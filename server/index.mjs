import path from 'node:path';
import { createAppServer } from './app.mjs';

const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : undefined;

const server = createAppServer({
  ...(DATA_DIR ? { dataDir: DATA_DIR } : {}),
});

server.listen(PORT, HOST, () => {
  console.log(`[icast-api] Server listening at http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`[icast-api] Received ${signal}, shutting down...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
