const config = require('../config');

async function checkAudit(guild, client, { db, logToChannel }) {
  try {
    // Example: check recent channel deletions in last 10s
    const logs = await guild.fetchAuditLogs({ limit: 20 });
    const entries = logs.entries.filter(e => e.action === 12 || e.action === 13); // channel delete/create codes may vary
    if (entries.size >= 5) {
      const suspects = new Set();
      entries.forEach(e => suspects.add(e.executorId));
      await logToChannel(client, 'error', 'ANTINUKE', `Attività sospetta: ${entries.size} modifiche canali. Sospetti: ${[...suspects].join(',')}`);
    }
  } catch (err) {
    console.error('antinuke check error', err);
  }
}

module.exports = { checkAudit };
