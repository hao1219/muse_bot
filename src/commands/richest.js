const { SlashCommandBuilder } = require('discord.js');

const DEFAULT_EN_DESCRIPTION = 'Show the richest 5 users by balance';
const DEFAULT_ZH_DESCRIPTION = '查看最富有的 5 位使用者';

function formatLeaderboard(topUsers) {
  return topUsers
    .map((entry, index) => {
      const rank = index + 1;
      const label = rank === 1 ? '首富' : `第${rank}名`;
      const mention = `<@${entry.userId}>`;
      return `${rank}.${label}- ${mention} ${entry.balance}金幣`;
    })
    .join('\n');
}

async function executeRichest(interaction, context) {
  const topUsers = await context.economy.getRichestUsers(5);

  if (topUsers.length === 0) {
    await interaction.reply('目前還沒有任何金幣資料。');
    return;
  }

  await interaction.reply(formatLeaderboard(topUsers));
}

function createRichestCommand({
  name,
  description,
  descriptionLocalizations,
  nameLocalizations,
}) {
  const builder = new SlashCommandBuilder().setName(name).setDescription(description);

  if (descriptionLocalizations) {
    builder.setDescriptionLocalizations(descriptionLocalizations);
  }

  if (nameLocalizations) {
    builder.setNameLocalizations(nameLocalizations);
  }

  return {
    data: builder,
    execute: executeRichest,
  };
}

module.exports = [
  createRichestCommand({
    name: 'richest',
    description: DEFAULT_EN_DESCRIPTION,
    descriptionLocalizations: {
      'zh-TW': DEFAULT_ZH_DESCRIPTION,
      'zh-CN': DEFAULT_ZH_DESCRIPTION,
    },
    nameLocalizations: {
      'zh-TW': '富豪榜',
      'zh-CN': '富豪榜',
    },
  }),
  createRichestCommand({
    name: '富豪榜',
    description: DEFAULT_ZH_DESCRIPTION,
    descriptionLocalizations: {
      'en-US': DEFAULT_EN_DESCRIPTION,
      'en-GB': DEFAULT_EN_DESCRIPTION,
    },
  }),
];
