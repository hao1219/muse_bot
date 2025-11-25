const schedule = require('node-schedule');
const { ROLE_CONFIG } = require('../constants/roleConfig');

class RoleService {
  constructor(client, database) {
    this.client = client;
    this.db = database;
    this.rainbowJobs = new Map();
  }

  async hydrate() {
    const guilds = this.client.guilds.cache;
    await Promise.all(
      guilds.map(async (guild) => {
        const guildData = await this.db.getGuild(guild.id);
        for (const [roleKey, roleInfo] of Object.entries(guildData.roles || {})) {
          const config = ROLE_CONFIG[roleKey];
          if (!config || !config.rotating) continue;
          const role = guild.roles.cache.get(roleInfo.id);
          if (role) {
            const colors = config.colors;
            const index = guildData.rainbowIndex % colors.length;
            const desiredColor = colors[index];
            if (desiredColor) {
              await role
                .setColor(desiredColor)
                .catch((err) => console.error('Failed to sync rainbow role color', err));
            }
            this._scheduleRainbowJob(guild.id, role, config);
          }
        }
      }),
    );
  }

  async ensureRole(guild, roleKey) {
    const config = ROLE_CONFIG[roleKey];
    if (!config) throw new Error(`Unknown role key ${roleKey}`);

    let storedRoleId;
    let role;

    await this.db.updateGuild(guild.id, async (guildData) => {
      storedRoleId = guildData.roles[roleKey]?.id;
      if (storedRoleId) {
        role = guild.roles.cache.get(storedRoleId) || null;
      }

      if (!role) {
        role = await guild.roles.create({
          name: config.name,
          color: config.color ?? null,
          reason: 'Auto-created by bot for achievement reward',
        });
      } else if (config.color && role.color !== parseInt(config.color.replace('#', ''), 16)) {
        await role.setColor(config.color).catch(() => {});
      }

      guildData.roles[roleKey] = {
        id: role.id,
        rotating: Boolean(config.rotating),
      };
      if (config.rotating && typeof guildData.rainbowIndex !== 'number') {
        guildData.rainbowIndex = 0;
      }
    });

    if (config.rotating && role) {
      this._scheduleRainbowJob(guild.id, role, config);
    }

    return role;
  }

  async grantRole(member, roleKey) {
    const guild = member.guild;
    const role = await this.ensureRole(guild, roleKey);
    if (!role) {
      throw new Error(`Unable to resolve role ${roleKey}`);
    }
    if (!member.roles.cache.has(role.id)) {
      await member.roles
        .add(role, 'Achievement reward')
        .catch((err) => console.error('Failed to assign role', err));
    }
    return role;
  }

  _scheduleRainbowJob(guildId, role, config) {
    const existingJob = this.rainbowJobs.get(guildId);
    if (existingJob) {
      existingJob.cancel();
    }

    const job = schedule.scheduleJob('*/30 * * * *', async () => {
      try {
        const guildData = await this.db.getGuild(guildId);
        const colors = config.colors;
        const nextIndex = (guildData.rainbowIndex + 1) % colors.length;
        const nextColor = colors[nextIndex];
        await role.setColor(nextColor);
        await this.db.updateGuild(guildId, async (mutableGuild) => {
          mutableGuild.rainbowIndex = nextIndex;
        });
      } catch (err) {
        console.error('Rainbow role rotation failed:', err);
      }
    });

    this.rainbowJobs.set(guildId, job);
  }
}

module.exports = RoleService;
