const { EmbedBuilder } = require('discord.js');

function success(title, description) {
  return new EmbedBuilder().setColor('Green').setTitle(title).setDescription(description).setTimestamp();
}

function error(title, description) {
  return new EmbedBuilder().setColor('Red').setTitle(title).setDescription(description).setTimestamp();
}

function info(title, description) {
  return new EmbedBuilder().setColor('Blue').setTitle(title).setDescription(description).setTimestamp();
}

module.exports = { success, error, info };
