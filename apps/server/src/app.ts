import fastify, { type FastifyInstance } from 'fastify';
import { readServerConfig, type ServerConfig } from './config.js';
import { createLegacyDomainAdapter } from './domain/legacy-domain-adapter.js';
import { registerRoutes } from './routes/index.js';

export interface BuildAppOptions {
  config?: ServerConfig;
}

export function buildApp(options: BuildAppOptions = {}): FastifyInstance {
  const config = options.config || readServerConfig();
  const app = fastify({
    logger: true,
  });
  const adapter = createLegacyDomainAdapter(config);

  app.get('/', async () => ({
    ok: true,
    service: config.serviceName,
    message: 'Enjoylife backend skeleton',
    health: '/healthz',
    legacyBridge: '/v2/domain/bridge',
  }));

  registerRoutes(app, { config, adapter });

  app.setNotFoundHandler(async (request, reply) => {
    reply.code(404);
    return {
      ok: false,
      error: 'not_found',
      path: request.url,
    };
  });

  return app;
}
