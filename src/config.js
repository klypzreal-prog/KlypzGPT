const dotenv = require('dotenv');
dotenv.config();

const get = (key, fallback = undefined) => process.env[key] ?? fallback;

module.exports = {
  token: get('DISCORD_TOKEN'),
  clientId: get('CLIENT_ID'),
  guildId: get('GUILD_ID'),
  ai: {
    apiKey: get('AI_API_KEY'),
    model: get('AI_MODEL', 'gpt-4o'),
    maxHistory: Number(get('MAX_HISTORY_MESSAGES', 20))
  },
  db: {
    url: get('DATABASE_URL')
  },
  logs: {
    channelId: get('LOG_CHANNEL_ID')
  },
  features: {
    antiraid: get('ANTIRAID_ENABLED', 'true') === 'true',
    antinuke: get('ANTINUKE_ENABLED', 'true') === 'true',
    antispam: get('ANTISPAM_ENABLED', 'true') === 'true'
  }
};
