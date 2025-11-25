const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { SHOP_ITEMS } = require('../constants/shopItems');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('shop')
    .setDescription('查看商店列表')
    .setDescriptionLocalizations({
      'zh-TW': '查看商店列表',
      'zh-CN': '查看商店列表',
    }),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('🍹 商店菜單')
      .setDescription('使用 `/buy <商品名稱>` 購買你想要的飲品！')
      .setColor('#FF8C00');

    SHOP_ITEMS.forEach((item) => {
      const valueParts = [`價格：${item.price} 金幣`];
      if (!item.color) {
        valueParts.push('幻彩輪替');
      }
      embed.addFields({
        name: item.name,
        value: valueParts.join(' ｜ '),
        inline: false,
      });
    });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
