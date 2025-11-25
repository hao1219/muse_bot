const {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
} = require('discord.js');
const { WORK_ACTIONS } = require('../constants/workActions');
const { formatDuration } = require('../utils/time');

const ACTION_CHOICES = WORK_ACTIONS.map((action) => ({
  name: action.localeName,
  value: action.id,
}));

module.exports = {
  data: new SlashCommandBuilder()
    .setName('work')
    .setDescription('做個小工作賺金幣！')
    .setDescriptionLocalizations({
      'zh-TW': '做個小工作賺金幣！',
      'zh-CN': '做個小工作賺金幣！',
    })
    .addStringOption((option) =>
      option
        .setName('action')
        .setDescription('選擇要做的工作')
        .setDescriptionLocalizations({
          'zh-TW': '選擇要做的工作',
          'zh-CN': '選擇要做的工作',
        })
        .setRequired(true)
        .addChoices(...ACTION_CHOICES),
    ),
  /**
   * @param {ChatInputCommandInteraction} interaction
   * @param {object} context
   */
  async execute(interaction, context) {
    const actionId = interaction.options.getString('action', true);
    const action = WORK_ACTIONS.find((item) => item.id === actionId);
    if (!action) {
      await interaction.reply({
        content: '找不到這個工作選項，請重試。',
        ephemeral: true,
      });
      return;
    }
    const result = await context.economy.applyWork(
      interaction.user.id,
      action.id,
    );

    if (!result.ok) {
      await interaction.reply({
        content: `⏳ ${action.localeName} 還在冷卻中，剩餘 ${formatDuration(
          result.remainingSeconds,
        )}`,
        ephemeral: true,
      });
      return;
    }

    const mention = interaction.user.toString();
    await interaction.reply({
      content: `${mention} ${action.localeName} 獲得${action.reward}金幣！\n目前餘額：${result.balance}`,
    });
  },
};
