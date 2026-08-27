const axios = require('axios');
const config = require('../config');

const OPENAI_API = 'https://api.openai.com/v1/chat/completions';

async function ask(messages = [], options = {}) {
  if (!config.ai.apiKey) throw new Error('AI_API_KEY not configured');
  const model = config.ai.model;
  try {
    const res = await axios.post(OPENAI_API, {
      model,
      messages,
      max_tokens: options.maxTokens || 800,
      temperature: options.temperature ?? 0.2
    }, {
      headers: { Authorization: `Bearer ${config.ai.apiKey}` }
    });
    const choice = res.data.choices && res.data.choices[0];
    return choice?.message?.content ?? null;
  } catch (err) {
    throw err;
  }
}

module.exports = { ask };
