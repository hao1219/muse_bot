const { WORK_ACTIONS } = require('../constants/workActions');
const { SHOP_ITEMS, ITEM_NAME_TO_ID } = require('../constants/shopItems');
const { ACHIEVEMENTS_BY_ITEM } = require('../constants/achievements');

const WORK_ACTIONS_BY_ID = WORK_ACTIONS.reduce((acc, action) => {
  acc[action.id] = action;
  return acc;
}, {});

const WORK_ACTIONS_BY_COMMAND = WORK_ACTIONS.reduce((acc, action) => {
  acc[action.commandName] = action;
  return acc;
}, {});

const SHOP_ITEMS_BY_ID = SHOP_ITEMS.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

class EconomyService {
  constructor(database) {
    this.db = database;
  }

  getItemByName(name) {
    const itemId = ITEM_NAME_TO_ID[name];
    if (!itemId) return null;
    return SHOP_ITEMS_BY_ID[itemId];
  }

  getItemById(id) {
    return SHOP_ITEMS_BY_ID[id] || null;
  }

  getWorkActionByCommand(commandName) {
    return WORK_ACTIONS_BY_COMMAND[commandName] || null;
  }

  async getUserProfile(userId) {
    return this.db.getUser(userId);
  }

  async getBalance(userId) {
    const user = await this.db.getUser(userId);
    return user.balance;
  }

  async applyWork(userId, actionId) {
    const action = WORK_ACTIONS_BY_ID[actionId];
    if (!action) {
      throw new Error('Unknown work action');
    }

    const now = Date.now();
    let result;

    await this.db.updateUser(userId, async (user) => {
      const lastUsed = user.workCooldowns[actionId] || 0;
      const elapsed = (now - lastUsed) / 1000;
      if (elapsed < action.cooldownSeconds) {
        const remaining = action.cooldownSeconds - elapsed;
        result = {
          ok: false,
          remainingSeconds: Math.ceil(remaining),
          reward: 0,
          balance: user.balance,
        };
        return;
      }

      user.balance += action.reward;
      user.workCooldowns[actionId] = now;
      result = {
        ok: true,
        remainingSeconds: 0,
        reward: action.reward,
        balance: user.balance,
      };
    });

    return result;
  }

  async getCooldownOverview(userId) {
    const user = await this.db.getUser(userId);
    const now = Date.now();

    return WORK_ACTIONS.map((action) => {
      const lastUsed = user.workCooldowns[action.id] || 0;
      const elapsed = (now - lastUsed) / 1000;
      const remainingSeconds = Math.max(
        0,
        Math.ceil(action.cooldownSeconds - elapsed),
      );
      return {
        id: action.id,
        name: action.localeName,
        reward: action.reward,
        remainingSeconds,
        cooldownSeconds: action.cooldownSeconds,
      };
    });
  }

  async getRichestUsers(limit = 5) {
    const users = await this.db.listUsers();
    return users
      .filter((user) => typeof user.balance === 'number')
      .sort((a, b) => {
        if (b.balance !== a.balance) {
          return b.balance - a.balance;
        }
        return (a.createdAt || 0) - (b.createdAt || 0);
      })
      .slice(0, limit)
      .map((user) => ({
        userId: user.userId,
        balance: user.balance,
      }));
  }

  async purchaseItem(userId, itemId) {
    const item = SHOP_ITEMS_BY_ID[itemId];
    if (!item) throw new Error('Unknown item');

    const now = Date.now();
    let outcome;

    await this.db.updateUser(userId, async (user) => {
      if (user.balance < item.price) {
        outcome = {
          ok: false,
          reason: 'INSUFFICIENT_FUNDS',
          balance: user.balance,
        };
        return;
      }

      user.balance -= item.price;
      if (!user.purchases[itemId]) {
        user.purchases[itemId] = 0;
      }
      user.purchases[itemId] += 1;

      outcome = {
        ok: true,
        price: item.price,
        balance: user.balance,
        purchaseCount: user.purchases[itemId],
        timestamp: now,
      };
    });

    return outcome;
  }

  async recordAchievement(userId, achievementId) {
    return this.db.updateUser(userId, async (user) => {
      if (!user.achievements[achievementId]) {
        user.achievements[achievementId] = {
          unlockedAt: Date.now(),
        };
      }
    });
  }

  async hasAchievement(userId, achievementId) {
    const user = await this.db.getUser(userId);
    return Boolean(user.achievements[achievementId]);
  }

  getAchievementsByItem(itemId) {
    return ACHIEVEMENTS_BY_ITEM[itemId] || [];
  }
}

module.exports = EconomyService;
