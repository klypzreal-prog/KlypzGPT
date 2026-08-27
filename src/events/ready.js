const { ActivityType } = require('discord.js');
const config = require('../config');
const { logToChannel } = require('../utils/logger');

module.exports = async (client) => {
  console.log(`${client.user.tag} è online`);
  client.user.setPresence({ activities: [{ name: 'KlypzGPT • AI & Security', type: ActivityType.Listening }] });
  // log startup
  await logToChannel(client, 'info', 'KlypzGPT avviato', `${client.user.tag} è online`);
};
