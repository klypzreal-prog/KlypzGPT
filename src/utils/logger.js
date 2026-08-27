const { info, error } = require('./embeds');
const config = require('../config');

async function logToChannel(client, type, title, description) {
  try {
    const channelId = config.logs.channelId;
    if (!channelId) return;
    const ch = await client.channels.fetch(channelId).catch(() => null);
    if (!ch) return;
    const embed = type === 'error' ? error(title, description) : info(title, description);
    await ch.send({ embeds: [embed] }).catch(() => null);
  } catch (err) {
    console.error('Log error', err);
  }
}

module.exports = { logToChannel };
