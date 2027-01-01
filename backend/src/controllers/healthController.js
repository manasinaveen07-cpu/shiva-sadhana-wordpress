import { getDb } from '../database/connection.js';

export function getHealth(_req, res) {
  const db = getDb();
  const row = db.prepare('SELECT 1 AS ok').get();
  res.json({
    success: true,
    status: 'ok',
    database: row?.ok === 1 ? 'connected' : 'error',
    timestamp: new Date().toISOString(),
  });
}
