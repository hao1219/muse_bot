const { SlashCommandBuilder } = require('discord.js');
const { WORK_ACTIONS } = require('../constants/workActions');
const { formatDuration } = require('../utils/time');

const commands = WORK_ACTIONS.map((action) => {
  const builder = new SlashCommandBuilder()
    .setName(action.commandName)
    .setDescription(`快速執行 ${action.localeName}`)
    .setDescriptionLocalizations({
      'zh-TW': `快速執行 ${action.localeName}`,
      'zh-CN': `快速執行 ${action.localeName}`,
    })
    .setNameLocalizations({
      'zh-TW': action.localeName,
      'zh-CN': action.localeName,
    });

  return {
    data: builder,
    async execute(interaction, context) {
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
});

module.exports = commands;
