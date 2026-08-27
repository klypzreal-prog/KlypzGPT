const { PermissionFlagsBits } = require('discord.js');

module.exports = {
  async execute(client, interaction) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.ManageMessages)) return interaction.reply({ content: '❌ Non hai i permessi necessari.', ephemeral: true });
    // Purge is not wired to options in register; implement via follow-up message for now
    await interaction.reply({ content: 'Uso: specifica il numero di messaggi come primo argomento (non implementato via slash)', ephemeral: true });
  }
};
