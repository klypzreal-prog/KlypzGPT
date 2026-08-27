module.exports = {
  async execute(client, interaction, { db }) {
    const channel = interaction.options.getChannel('channel');
    await db.query('INSERT INTO settings (guild_id, log_channel_id) VALUES ($1,$2) ON CONFLICT (guild_id) DO UPDATE SET log_channel_id = EXCLUDED.log_channel_id', [interaction.guild.id, channel.id]);
    await interaction.reply({ content: `✅ Canale log impostato su ${channel}`, ephemeral: true });
  }
};
