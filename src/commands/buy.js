const { SlashCommandBuilder } = require('discord.js');
const { SHOP_ITEMS } = require('../constants/shopItems');

const ITEM_CHOICES = SHOP_ITEMS.map((item) => ({
  name: item.name,
  value: item.id,
}));

module.exports = {
  data: new SlashCommandBuilder()
    .setName('buy')
    .setDescription('購買商品')
    .setDescriptionLocalizations({
      'zh-TW': '購買商品',
      'zh-CN': '購買商品',
    })
    .addStringOption((option) =>
      option
        .setName('item')
        .setDescription('選擇要購買的商品')
        .setDescriptionLocalizations({
          'zh-TW': '選擇要購買的商品',
          'zh-CN': '選擇要購買的商品',
        })
        .setRequired(true)
        .addChoices(...ITEM_CHOICES),
    ),
  async execute(interaction, context) {
    if (!interaction.inGuild()) {
      await interaction.reply({
        content: '購買指令需要在伺服器內使用喔！',
        ephemeral: true,
      });
      return;
    }

    const itemId = interaction.options.getString('item', true);
    const item = context.economy.getItemById(itemId);
    if (!item) {
      await interaction.reply({
        content: '找不到這項商品，請重新選擇。',
        ephemeral: true,
      });
      return;
    }

    const outcome = await context.economy.purchaseItem(
      interaction.user.id,
      itemId,
    );

    if (!outcome.ok) {
      await interaction.reply({
        content: `💸 金幣不足，還差 **${
          item.price - outcome.balance
        }** 金幣才買得起 **${item.name}**。`,
        ephemeral: true,
      });
      return;
    }

    const unlockedRewards = [];
    const achievements = context.economy.getAchievementsByItem(itemId);

    for (const achievement of achievements) {
      const alreadyUnlocked = await context.economy.hasAchievement(
        interaction.user.id,
        achievement.id,
      );
      if (
        !alreadyUnlocked &&
        outcome.purchaseCount >= achievement.requirement.count
      ) {
        await context.economy.recordAchievement(
          interaction.user.id,
          achievement.id,
        );
        let roleMention = achievement.name;
        if (achievement.roleKey) {
          const member = await interaction.guild.members.fetch(
            interaction.user.id,
          );
          const role = await context.roleService.grantRole(
            member,
            achievement.roleKey,
          );
          if (role) {
            roleMention = `<@&${role.id}>`;
          }
        }
        unlockedRewards.push(roleMention);
      }
    }

    let message = `🛒 你購買了 **${item.name}**，花費 **${item.price}** 金幣。\n目前餘額：**${outcome.balance}** 金幣。`;

    if (unlockedRewards.length) {
      message += `\n🎉 解鎖稱號／身份組：${unlockedRewards.join('、')}`;
    }

    await interaction.reply({ content: message });
  },
};
