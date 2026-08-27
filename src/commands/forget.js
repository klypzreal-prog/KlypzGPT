const ai = require('../ai');

module.exports = {
  async execute(client, interaction) {
    await ai.forgetConversation(interaction.guild?.id ?? 'dm', interaction.channel.id);
    await interaction.reply({ content: '✅ Conversazione dimenticata per questo canale.', ephemeral: true });
  }
};
