import { buildApp } from './app.js';
import { readServerConfig } from './config.js';

const config = readServerConfig();
const app = buildApp({ config });

async function start(): Promise<void> {
  try {
    const address = await app.listen({
      host: config.host,
      port: config.port,
    });

    app.log.info(
      { address, service: config.serviceName },
      'Enjoylife backend started',
    );
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

async function shutdown(signal: string): Promise<void> {
  app.log.info({ signal }, 'Shutting down Enjoylife backend');
  await app.close();
  process.exit(0);
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});

void start();
