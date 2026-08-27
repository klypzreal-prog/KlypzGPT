const { Pool } = require('pg');
const config = require('../config');

const pool = new Pool({ connectionString: config.db.url });

async function query(text, params) {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

module.exports = { pool, query };
