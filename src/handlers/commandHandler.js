const { Routes, REST } = require('discord.js');
const config = require('../config');
const db = require('../db');
const { logToChannel } = require('../utils/logger');

module.exports = async (client, interaction) => {
  if (!interaction.isChatInputCommand()) return;
  try {
    const cmd = interaction.commandName;
    // dynamic require - make sure to handle known commands
    const handlerPath = `../commands/${cmd}`;
    let handler;
    try {
      handler = require(handlerPath);
    } catch (e) {
      return interaction.reply({ content: 'Comando non implementato.', ephemeral: true });
    }
    await handler.execute(client, interaction, { db, logToChannel });
  } catch (err) {
    console.error('interaction handler error', err);
    if (!interaction.replied) interaction.reply({ content: 'Errore interno', ephemeral: true });
  }
};
