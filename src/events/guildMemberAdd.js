const config = require('../config');
const { logToChannel } = require('../utils/logger');

// Simple antiraid detector: count joins within short window
const joinCache = new Map();

module.exports = async (client, member) => {
  try {
    const guildId = member.guild.id;
    const now = Date.now();
    if (!joinCache.has(guildId)) joinCache.set(guildId, []);
    const arr = joinCache.get(guildId);
    arr.push(now);
    // keep only last 30s
    const window = 30_000;
    while (arr.length && now - arr[0] > window) arr.shift();
    // if many joins in window, alert
    if (arr.length >= 5) {
      await logToChannel(client, 'info', 'Antiraid', `Rilevati ${arr.length} join in ${window/1000}s su ${member.guild.name}`);
      // optional: lock invites or alert moderators - left as configurable action
    }
  } catch (err) { console.error('guildMemberAdd err', err); }
};
