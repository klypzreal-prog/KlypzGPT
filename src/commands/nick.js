const { PermissionFlagsBits } = require('discord.js');

module.exports = {
  async execute(client, interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.ChangeNickname)) return interaction.reply({ content: '❌ Non hai i permessi necessari.', ephemeral: true });
    await interaction.reply({ content: 'Comando nick non ancora implementato via slash.', ephemeral: true });
  }
};
