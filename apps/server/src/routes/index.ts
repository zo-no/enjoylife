import type { FastifyInstance } from 'fastify';
import type { ServerConfig } from '../config.js';
import type { LegacyDomainAdapter } from '../domain/legacy-domain-adapter.js';
import { registerApiRoutes } from './api.js';
import { registerDomainRoutes } from './domain.js';
import { registerHealthRoutes } from './health.js';

export interface RegisterRoutesDependencies {
  config: ServerConfig;
  adapter: LegacyDomainAdapter;
}

export function registerRoutes(app: FastifyInstance, deps: RegisterRoutesDependencies): void {
  registerHealthRoutes(app, deps.config);
  registerApiRoutes(app, { adapter: deps.adapter });
  registerDomainRoutes(app, { adapter: deps.adapter });
}
