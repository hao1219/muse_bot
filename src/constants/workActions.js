const MINUTE = 60;
const HOUR = 60 * MINUTE;

// Definition of each work action and its associated rewards/cooldowns.
const WORK_ACTIONS = [
  {
    id: 'serve_dishes',
    commandName: 'work_serve',
    localeName: '端盤子',
    baseCommand: 'work',
    reward: 15,
    cooldownSeconds: 10 * MINUTE,
  },
  {
    id: 'hand_out_flyers',
    commandName: 'work_flyer',
    localeName: '發傳單',
    baseCommand: 'work',
    reward: 15,
    cooldownSeconds: 10 * MINUTE,
  },
  {
    id: 'shake_drinks',
    commandName: 'work_shake',
    localeName: '搖手搖',
    baseCommand: 'work',
    reward: 20,
    cooldownSeconds: 15 * MINUTE,
  },
  {
    id: 'deliver_food',
    commandName: 'work_delivery',
    localeName: '跑外送',
    baseCommand: 'work',
    reward: 25,
    cooldownSeconds: 20 * MINUTE,
  },
  {
    id: 'sell_booty',
    commandName: 'work_sell',
    localeName: '賣屁股',
    baseCommand: 'work',
    reward: 100,
    cooldownSeconds: 24 * HOUR,
  },
];

module.exports = {
  WORK_ACTIONS,
};

