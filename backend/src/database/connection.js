import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { env } from '../config/env.js';

let dbInstance = null;

export function runMigrationsAndSeeds(db) {
  const migrationsDir = path.join(env.projectRoot, 'database', 'migrations');
  const seedsDir = path.join(env.projectRoot, 'database', 'seeds');

  if (fs.existsSync(migrationsDir)) {
    const migrationFiles = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql')).sort();
    for (const file of migrationFiles) {
      db.exec(fs.readFileSync(path.join(migrationsDir, file), 'utf8'));
    }
  }

  if (fs.existsSync(seedsDir)) {
    const seedFiles = fs.readdirSync(seedsDir).filter((f) => f.endsWith('.sql')).sort();
    for (const file of seedFiles) {
      db.exec(fs.readFileSync(path.join(seedsDir, file), 'utf8'));
    }
  }
}

export function getDb(customPath = env.dbPath) {
  if (dbInstance) return dbInstance;

  if (customPath !== ':memory:') {
    fs.mkdirSync(path.dirname(customPath), { recursive: true });
  }

  dbInstance = new DatabaseSync(customPath);
  dbInstance.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  runMigrationsAndSeeds(dbInstance);
  return dbInstance;
}

export function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
