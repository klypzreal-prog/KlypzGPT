const db = require('../db');
const openai = require('./openai');
const config = require('../config');

async function addMessageToHistory(guildId, channelId, userId, role, content) {
  await db.query(
    `INSERT INTO conversation_history (guild_id, channel_id, user_id, role, content) VALUES ($1,$2,$3,$4,$5)`,
    [guildId, channelId, userId, role, content]
  );
}

async function getHistory(guildId, channelId, limit = null) {
  const max = limit ?? config.ai.maxHistory;
  const res = await db.query(
    `SELECT role, content FROM conversation_history WHERE guild_id=$1 AND channel_id=$2 ORDER BY id DESC LIMIT $3`,
    [guildId, channelId, max]
  );
  // reverse to chronological
  return res.rows.reverse().map(r => ({ role: r.role, content: r.content }));
}

async function forgetConversation(guildId, channelId) {
  await db.query(`DELETE FROM conversation_history WHERE guild_id=$1 AND channel_id=$2`, [guildId, channelId]);
}

async function askAI({ guildId, channelId, userId, prompt }) {
  // Build messages with system prompt in Italian
  const history = await getHistory(guildId, channelId, config.ai.maxHistory);
  const system = { role: 'system', content: 'Sei KlypzGPT, un assistente AI che risponde in italiano a meno che non venga richiesto altro.' };
  const userMsg = { role: 'user', content: prompt };
  const messages = [system, ...history, userMsg];

  const reply = await openai.ask(messages);
  // save user and assistant to history
  await addMessageToHistory(guildId, channelId, userId, 'user', prompt);
  if (reply) await addMessageToHistory(guildId, channelId, 'assistant', 'assistant', reply);
  return reply;
}

module.exports = { askAI, forgetConversation, getHistory };
