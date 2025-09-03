import 'dotenv/config';
import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';

const port = env.PORT;

const server = app.listen(port, () => {
  logger.info(`🚀 Server running on http://localhost:${port}`);
  logger.info(`📚 Swagger docs at http://localhost:${port}/docs`);
});

const shutdown = (code = 0) =>
  server.close(() => {
    logger.info('🛑 Server closed.');
    process.exit(code);
  });

process.on('unhandledRejection', (err: any) => {
  logger.error(`Unhandled Rejection: ${err?.message || err}`);
  shutdown(1);
});

process.on('uncaughtException', (err: any) => {
  logger.error(`Uncaught Exception: ${err?.message || err}`);
  shutdown(1);
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
