const fs = require('fs');
const path = require('path');

class JsonDatabase {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = { users: {}, guilds: {} };
    this._queue = Promise.resolve();
  }

  async init() {
    await fs.promises.mkdir(path.dirname(this.filePath), { recursive: true });
    try {
      const raw = await fs.promises.readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        this.data = {
          users: parsed.users || {},
          guilds: parsed.guilds || {},
        };
      }
    } catch (err) {
      if (err.code === 'ENOENT') {
        await this._persist();
      } else {
        throw err;
      }
    }
  }

  async resetCache() {
    await this.init();
  }

  async _persist() {
    const payload = JSON.stringify(this.data, null, 2);
    await fs.promises.writeFile(this.filePath, payload, 'utf8');
  }

  async _enqueue(task) {
    this._queue = this._queue.then(() => task()).catch((err) => {
      // Prevent queue from locking on errors.
      console.error('[JsonDatabase] Task failed:', err);
    });
    return this._queue;
  }

  _getOrCreateUser(userId) {
    if (!this.data.users[userId]) {
      this.data.users[userId] = {
        balance: 0,
        workCooldowns: {},
        purchases: {},
        achievements: {},
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    }
    return this.data.users[userId];
  }

  async getUser(userId) {
    return this._enqueue(async () => {
      const user = this._getOrCreateUser(userId);
      return JSON.parse(JSON.stringify(user));
    });
  }

  async updateUser(userId, mutator) {
    return this._enqueue(async () => {
      const user = this._getOrCreateUser(userId);
      await mutator(user);
      user.updatedAt = Date.now();
      await this._persist();
      return JSON.parse(JSON.stringify(user));
    });
  }

  async listUsers() {
    return this._enqueue(async () => {
      return Object.entries(this.data.users).map(([userId, user]) => {
        const clone = JSON.parse(JSON.stringify(user));
        return { userId, ...clone };
      });
    });
  }

  _getOrCreateGuild(guildId) {
    if (!this.data.guilds[guildId]) {
      this.data.guilds[guildId] = {
        roles: {},
        rainbowIndex: 0,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    }
    return this.data.guilds[guildId];
  }

  async getGuild(guildId) {
    return this._enqueue(async () => {
      const guild = this._getOrCreateGuild(guildId);
      return JSON.parse(JSON.stringify(guild));
    });
  }

  async updateGuild(guildId, mutator) {
    return this._enqueue(async () => {
      const guild = this._getOrCreateGuild(guildId);
      await mutator(guild);
      guild.updatedAt = Date.now();
      await this._persist();
      return JSON.parse(JSON.stringify(guild));
    });
  }
}

module.exports = JsonDatabase;
