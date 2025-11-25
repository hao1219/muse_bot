require('dotenv').config();

const path = require('path');
const {
  Client,
  Collection,
  Events,
  GatewayIntentBits,
  Partials,
} = require('discord.js');

const JsonDatabase = require('./storage/jsonDatabase');
const EconomyService = require('./services/economyService');
const RoleService = require('./services/roleService');
const commands = require('./commands');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  partials: [Partials.GuildMember],
});

const dataFile = path.join(__dirname, '..', 'data', 'storage.json');
const database = new JsonDatabase(dataFile);
const economy = new EconomyService(database);
const roleService = new RoleService(client, database);

client.commands = new Collection();

for (const command of commands) {
  client.commands.set(command.data.name, command);
}

const context = {
  economy,
  roleService,
};

client.once(Events.ClientReady, async (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
  await roleService.hydrate();
});

client.on(Events.GuildCreate, async (guild) => {
  await database.updateGuild(guild.id, async () => {});
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction, context);
  } catch (error) {
    console.error('Command execution failed:', error);
    if (interaction.deferred || interaction.replied) {
      await interaction.followUp({
        content: '執行指令時發生錯誤，請稍後再試。',
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: '執行指令時發生錯誤，請稍後再試。',
        ephemeral: true,
      });
    }
  }
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('⚠️  DISCORD_TOKEN 尚未設定，請在 .env 中提供 token。');
  process.exit(1);
}

(async () => {
  try {
    await database.init();
    await client.login(token);
  } catch (error) {
    console.error('Bot 啟動失敗：', error);
    process.exit(1);
  }
})();

