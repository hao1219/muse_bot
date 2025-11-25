// Shop catalog with display metadata.
const SHOP_ITEMS = [
  {
    id: 'peach_sparkle',
    name: '水桃粉果⋆˚ 𝜗𝜚˚⋆🍑',
    price: 25,
    color: '#FF9797',
  },
  {
    id: 'strawberry_infused',
    name: '酒漬草莓⋅˚₊‧ 🍓‧₊˚ ⋅',
    price: 25,
    color: '#FF5151',
  },
  {
    id: 'orange_iced_tea',
    name: '甜橙冰茶⟡🍊₊˚⊹♡',
    price: 20,
    color: '#FF9224',
  },
  {
    id: 'coconut_latte',
    name: '生椰拿鐵˚₊ʚ🥥ɞ₊˚',
    price: 25,
    color: '#C48888',
  },
  {
    id: 'salted_green_apple',
    name: '鹽津青蘋₊˚🍏₊ ⊹',
    price: 20,
    color: '#90ee90',
  },
  {
    id: 'blueberry_mix',
    name: '藍莓漿果˗ˏˋ ꒰🫐꒱ ˎˊ˗',
    price: 30,
    color: '#6495ed',
  },
  {
    id: 'semi_ripe_grape',
    name: '輕熟葡萄🍇⋆𐙚₊˚⊹♡',
    price: 30,
    color: '#9370db',
  },
  {
    id: 'salty_lemon_mint',
    name: '鹹檸薄荷🍋⋆˚꩜',
    price: 30,
    color: '#ffff00',
  },
  {
    id: 'secret_mix',
    name: '秘制特調₊°ʚ✨₊°✧ﾟ。',
    price: 100,
    color: null, // Special handling (rainbow rotation)
  },
];

const ITEM_NAME_TO_ID = SHOP_ITEMS.reduce((acc, item) => {
  acc[item.name] = item.id;
  return acc;
}, {});

module.exports = {
  SHOP_ITEMS,
  ITEM_NAME_TO_ID,
};

