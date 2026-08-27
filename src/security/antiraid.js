const recentMessages = new Map();

function onMessage(message) {
  try {
    if (message.author.bot) return;
    const key = `${message.guild.id}:${message.author.id}`;
    if (!recentMessages.has(key)) recentMessages.set(key, []);
    const arr = recentMessages.get(key);
    arr.push(Date.now());
    // keep only last 10s
    while (arr.length && Date.now() - arr[0] > 10_000) arr.shift();
    if (arr.length > 15) {
      // flood detected - action configurable; here we simply emit a console warning
      console.warn(`Possible spam by ${message.author.tag} in ${message.guild.name}`);
    }
  } catch (err) { console.error(err); }
}

module.exports = { onMessage };
