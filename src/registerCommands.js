const { REST, Routes, SlashCommandBuilder } = require('discord.js');
const config = require('./config');
const fs = require('fs');

if (!config.clientId) {
  console.error('CLIENT_ID required to register commands');
  process.exit(1);
}

const commands = [];

// Minimal set of moderation and utility commands
commands.push(new SlashCommandBuilder().setName('ban').setDescription('Banna un utente').addUserOption(o => o.setName('target').setDescription('Utente').setRequired(true)).addStringOption(o=>o.setName('reason').setDescription('Motivo')));
commands.push(new SlashCommandBuilder().setName('kick').setDescription('Kicka un utente').addUserOption(o => o.setName('target').setDescription('Utente').setRequired(true)).addStringOption(o=>o.setName('reason').setDescription('Motivo')));
commands.push(new SlashCommandBuilder().setName('warn').setDescription('Aggiungi un warn').addUserOption(o => o.setName('target').setDescription('Utente').setRequired(true)).addStringOption(o=>o.setName('reason').setDescription('Motivo')));
commands.push(new SlashCommandBuilder().setName('warnings').setDescription('Mostra i warnings di un utente').addUserOption(o => o.setName('target').setDescription('Utente').setRequired(false)));
commands.push(new SlashCommandBuilder().setName('forget').setDescription('Dimentica la conversazione nel canale'));
commands.push(new SlashCommandBuilder().setName('setlogs').setDescription('Imposta canale dei log').addChannelOption(o=>o.setName('channel').setDescription('Canale').setRequired(true)));

const rest = new REST({ version: '10' }).setToken(config.token);

async function register() {
  try {
    if (config.guildId) {
      console.log('Registering guild commands...');
      await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands.map(c=>c.toJSON()) });
      console.log('Guild commands registered');
    } else {
      console.log('Registering global commands...');
      await rest.put(Routes.applicationCommands(config.clientId), { body: commands.map(c=>c.toJSON()) });
      console.log('Global commands registered');
    }
  } catch (err) {
    console.error('Failed registering commands', err);
  }
}

register();
