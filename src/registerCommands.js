require('dotenv').config();

const { REST, Routes } = require('discord.js');
const commands = require('./commands');

const token = process.env.DISCORD_TOKEN;
const clientId =
  process.env.APPLICATION_ID || process.env.CLIENT_ID || process.env.BOT_CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token) {
  console.error('⚠️  未提供 DISCORD_TOKEN，無法註冊指令。');
  process.exit(1);
}

if (!clientId) {
  console.error('⚠️  未提供 APPLICATION_ID，無法註冊指令。');
  process.exit(1);
}

const rest = new REST({ version: '10' }).setToken(token);

async function register() {
  const payload = commands.map((command) => command.data.toJSON());

  try {
    if (guildId) {
      console.log(`註冊 ${payload.length} 個指令到測試伺服器 ${guildId}...`);
      await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
        body: payload,
      });
      console.log('伺服器指令註冊完成。');
    } else {
      console.log(`註冊 ${payload.length} 個全域指令...`);
      await rest.put(Routes.applicationCommands(clientId), { body: payload });
      console.log('全域指令註冊完成。');
    }
  } catch (error) {
    console.error('註冊指令時發生錯誤：', error);
    process.exit(1);
  }
}

register();

