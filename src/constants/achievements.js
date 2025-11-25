const { SHOP_ITEMS } = require('./shopItems');

const DEFAULT_TARGET_COUNT = 100;

// Secret mix exclusive rainbow achievement.
const BASE_ACHIEVEMENTS = [
  {
    id: 'rainbow_vomit',
    name: '彩虹嘔吐物🌈',
    description: '購買「秘制特調₊°ʚ✨₊°✧ﾟ。」100 次即可獲得彩虹嘔吐物稱號！',
    requirement: {
      itemId: 'secret_mix',
      count: DEFAULT_TARGET_COUNT,
    },
    roleKey: 'rainbow_vomit',
    announce: true,
  },
];

// Generate one achievement per regular drink and map to matching role.
const DRINK_ACHIEVEMENTS = SHOP_ITEMS.filter(
  (item) => item.id !== 'secret_mix',
).map((item) => ({
  id: `${item.id}_role`,
  name: item.name,
  description: `購買「${item.name}」${DEFAULT_TARGET_COUNT} 次即可獲得同名身份組！`,
  requirement: {
    itemId: item.id,
    count: DEFAULT_TARGET_COUNT,
  },
  roleKey: item.id,
  announce: true,
}));

// Achievement definitions triggered by purchase milestones.
const ACHIEVEMENTS = [...BASE_ACHIEVEMENTS, ...DRINK_ACHIEVEMENTS];

const ACHIEVEMENTS_BY_ITEM = ACHIEVEMENTS.reduce((acc, ach) => {
  const { itemId } = ach.requirement;
  if (!acc[itemId]) {
    acc[itemId] = [];
  }
  acc[itemId].push(ach);
  return acc;
}, {});

module.exports = {
  ACHIEVEMENTS,
  ACHIEVEMENTS_BY_ITEM,
};
