const { Client, GatewayIntentBits, Partials } = require('discord.js');
const config = require('./config');
const dbInit = require('./db/init');
const commandHandler = require('./handlers/commandHandler');
const messageHandler = require('./events/messageCreate');
const readyHandler = require('./events/ready');

async function main() {
  if (!config.token) {
    console.error('DISCORD_TOKEN not set in environment');
    process.exit(1);
  }

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Channel]
  });

  client.once('ready', () => readyHandler(client));

  client.on('messageCreate', (message) => messageHandler(client, message));
  client.on('interactionCreate', (interaction) => commandHandler(client, interaction));
  const guildMemberAdd = require('./events/guildMemberAdd');
  client.on('guildMemberAdd', (member) => guildMemberAdd(client, member));

  // init DB
  try {
    await dbInit.init();
    console.log('Database initialized');
  } catch (err) {
    console.error('Database init error', err);
  }

  client.login(config.token).catch(err => {
    console.error('Failed to login', err);
    process.exit(1);
  });
}

main();
