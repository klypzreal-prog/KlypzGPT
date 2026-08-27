module.exports = {
  async execute(client, interaction, { db }) {
    const target = interaction.options.getUser('target') ?? interaction.user;
    const res = await db.query('SELECT id, moderator_id, reason, created_at FROM warnings WHERE user_id=$1 AND guild_id=$2 ORDER BY created_at DESC', [target.id, interaction.guild.id]);
    if (res.rows.length === 0) return interaction.reply({ content: 'Nessun warn trovato.', ephemeral: true });
    const list = res.rows.map(r => `• ID:${r.id} by <@${r.moderator_id}> ${r.reason} (${r.created_at.toISOString()})`).join('\n');
    await interaction.reply({ content: `Warnings per ${target.tag}:\n${list}`, ephemeral: true });
  }
};
