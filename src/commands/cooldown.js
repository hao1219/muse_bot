const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { formatDuration } = require('../utils/time');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('cooldown')
    .setDescription('查看所有工作的冷卻狀態')
    .setDescriptionLocalizations({
      'zh-TW': '查看所有工作的冷卻狀態',
      'zh-CN': '查看所有工作的冷卻狀態',
    }),
  async execute(interaction, context) {
    const entries = await context.economy.getCooldownOverview(
      interaction.user.id,
    );

    const embed = new EmbedBuilder()
      .setTitle('🕒 工作冷卻一覽')
      .setColor('#1E90FF');

    entries.forEach((entry) => {
      const ready = entry.remainingSeconds <= 0;
      embed.addFields({
        name: entry.name,
        value: ready
          ? '✅ 可以立即執行'
          : `⏳ 冷卻中：${formatDuration(entry.remainingSeconds)}`,
        inline: false,
      });
    });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};

