const ai = require('../ai');
const antiraid = require('../security/antiraid');
const config = require('../config');
const { success, error } = require('../utils/embeds');

module.exports = async (client, message) => {
  try {
    if (message.author.bot) return;
    const content = message.content.trim();
    const prefix = 'klypzGPT';
    if (!content.toLowerCase().startsWith(prefix.toLowerCase())) return;

    const prompt = content.slice(prefix.length).trim();
    if (!prompt) return message.reply({ embeds: [error('Uso', 'Scrivi qualcosa dopo "KlypzGPT" per parlare con il bot.')] });

    // pass message to antiraid detector
    try { antiraid.onMessage(message); } catch (e) {}
    // Save and query AI
    await message.channel.sendTyping();
    const reply = await ai.askAI({ guildId: message.guild?.id ?? 'dm', channelId: message.channel.id, userId: message.author.id, prompt });
    if (!reply) return message.reply({ embeds: [error('Errore AI', 'Nessuna risposta dal modello AI.')] });
    await message.reply({ content: reply });
  } catch (err) {
    console.error('messageCreate error', err);
    try { await message.reply({ embeds: [error('Errore', 'Si è verificato un errore.') ]}); } catch (e) {}
  }
};
