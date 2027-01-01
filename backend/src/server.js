import { env } from './config/env.js';
import { getDb, closeDb } from './database/connection.js';
import { createApp } from './app.js';

getDb();
const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`Shiva Sadhana API running on http://localhost:${env.port}/api`);
});

function shutdown() {
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
