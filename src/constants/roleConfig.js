const { SHOP_ITEMS } = require('./shopItems');

const RAINBOW_COLORS = [
  '#FF0000',
  '#FF7F00',
  '#FFFF00',
  '#00FF00',
  '#0000FF',
  '#4B0082',
  '#9400D3',
];

const ROLE_CONFIG = {
  rainbow_vomit: {
    name: '彩虹嘔吐物🌈',
    color: RAINBOW_COLORS[0],
    rotating: true,
    colors: RAINBOW_COLORS,
  },
};

SHOP_ITEMS.filter((item) => item.id !== 'secret_mix').forEach((item) => {
  ROLE_CONFIG[item.id] = {
    name: item.name,
    color: item.color || '#FFFFFF',
    rotating: false,
  };
});

module.exports = {
  ROLE_CONFIG,
  RAINBOW_COLORS,
};
