import { getDb, closeDb } from './connection.js';
import { env } from '../config/env.js';

const db = getDb();
const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
  .all()
  .map((r) => r.name);

console.log(`Database ready at ${env.dbPath}`);
console.log(`Tables initialized: ${tables.join(', ')}`);
closeDb();
