import path from 'node:path';
import dotenv from 'dotenv';

const backendRoot = path.resolve(import.meta.dirname, '..', '..');
dotenv.config({ path: path.join(backendRoot, '.env') });

const resolvedDbPath = process.env.DB_PATH
  ? path.resolve(backendRoot, process.env.DB_PATH)
  : path.resolve(backendRoot, '..', 'database', 'shiva_sadhana.db');

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  dbPath: resolvedDbPath,
  adminApiKey: process.env.ADMIN_API_KEY || 'shiva-sadhana-dev-admin-key',
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 12),
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000),
  ipHashSalt: process.env.IP_HASH_SALT || 'shiva-sadhana-local-salt',
  backendRoot,
  projectRoot: path.resolve(backendRoot, '..'),
};
