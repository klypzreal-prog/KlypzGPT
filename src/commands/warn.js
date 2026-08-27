const { PermissionFlagsBits } = require('discord.js');

module.exports = {
  async execute(client, interaction, { db, logToChannel }) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.KickMembers)) return interaction.reply({ content: '❌ Non hai i permessi necessari.', ephemeral: true });
    const target = interaction.options.getUser('target');
    const reason = interaction.options.getString('reason') ?? 'Nessun motivo fornito';
    await db.query('INSERT INTO warnings (user_id, moderator_id, reason, guild_id) VALUES ($1,$2,$3,$4)', [target.id, interaction.user.id, reason, interaction.guild.id]);
    await interaction.reply({ content: `✅ Warn aggiunto a ${target.tag}` });
    await logToChannel(client, 'info', 'Warn', `${interaction.user.tag} ha warnato ${target.tag}: ${reason}`);
  }
};
