const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { SHOP_ITEMS } = require('../constants/shopItems');
const { ACHIEVEMENTS } = require('../constants/achievements');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('profile')
    .setNameLocalizations({
      'zh-TW': '個人資料',
      'zh-CN': '個人資料',
    })
    .setDescription('查看個人金幣與成就進度')
    .setDescriptionLocalizations({
      'zh-TW': '查看個人金幣與成就進度',
      'zh-CN': '查看個人金幣與成就進度',
    }),
  async execute(interaction, context) {
    const profile = await context.economy.getUserProfile(interaction.user.id);

    const purchaseLines = SHOP_ITEMS.map((item) => {
      const count = profile.purchases[item.id] || 0;
      return `${item.name}：${count} 次`;
    }).join('\n');

    const achievementLines = ACHIEVEMENTS.map((achievement) => {
      const count = profile.purchases[achievement.requirement.itemId] || 0;
      const target = achievement.requirement.count;
      const unlocked = Boolean(profile.achievements[achievement.id]);
      return `${unlocked ? '✅' : '⬜'} ${achievement.name} — ${count}/${target}`;
    }).join('\n');

    const embed = new EmbedBuilder()
      .setTitle(`${interaction.user.username} 的資料`)
      .setColor('#4CAF50')
      .addFields(
        {
          name: '金幣餘額',
          value: `${profile.balance} 💰`,
          inline: true,
        },
        {
          name: '工作冷卻數量',
          value: `${Object.keys(profile.workCooldowns || {}).length} 項`,
          inline: true,
        },
      )
      .addFields(
        {
          name: '購買紀錄',
          value: purchaseLines || '尚未購買任何商品',
        },
        {
          name: '成就進度',
          value: achievementLines || '目前尚未達成任何成就',
        },
      )
      .setFooter({
        text: '持續努力就能解鎖更多稱號！',
      });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};

