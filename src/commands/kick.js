const { PermissionFlagsBits } = require('discord.js');

module.exports = {
  async execute(client, interaction, { db, logToChannel }) {
    if (!interaction.member.permissions.has(PermissionFlagsBits.KickMembers)) return interaction.reply({ content: '❌ Non hai i permessi necessari.', ephemeral: true });
    const target = interaction.options.getUser('target');
    const reason = interaction.options.getString('reason') ?? 'Nessun motivo fornito';
    const member = await interaction.guild.members.fetch(target.id).catch(()=>null);
    if (!member) return interaction.reply({ content: 'Utente non trovato nel server.', ephemeral: true });
    if (member.id === interaction.guild.ownerId) return interaction.reply({ content: '❌ Non puoi moderare l owner.', ephemeral: true });
    if (member.roles.highest.position >= interaction.member.roles.highest.position) return interaction.reply({ content: '❌ Non puoi moderare questo utente per gerarchia ruoli.', ephemeral: true });
    await member.kick(reason).catch(err=>{throw err});
    await interaction.reply({ content: `✅ ${target.tag} kickato.` });
    await logToChannel(client, 'info', 'Kick', `${interaction.user.tag} ha kickato ${target.tag}: ${reason}`);
  }
};
