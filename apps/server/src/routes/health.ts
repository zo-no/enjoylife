import type { FastifyInstance } from 'fastify';
import type { ServerConfig } from '../config.js';

export function registerHealthRoutes(app: FastifyInstance, config: ServerConfig): void {
  app.get('/healthz', async () => ({
    ok: true,
    service: config.serviceName,
    ts: new Date().toISOString(),
  }));

  app.get('/readyz', async () => ({
    ok: true,
    ready: true,
  }));
}
