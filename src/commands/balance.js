const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('balance')
    .setNameLocalizations({
      'zh-TW': '錢包',
      'zh-CN': '錢包',
    })
    .setDescription('查看目前的金幣餘額')
    .setDescriptionLocalizations({
      'zh-TW': '查看目前的金幣餘額',
      'zh-CN': '查看目前的金幣餘額',
    }),
  async execute(interaction, context) {
    const balance = await context.economy.getBalance(interaction.user.id);
    await interaction.reply({
      content: `💰 你的錢包裡有 **${balance}** 金幣。`,
      ephemeral: true,
    });
  },
};

