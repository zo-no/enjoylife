import type { FastifyInstance } from 'fastify';
import type { LegacyDomainAdapter } from '../domain/legacy-domain-adapter.js';

export interface V2RouteDependencies {
  adapter: LegacyDomainAdapter;
}

export function registerDomainRoutes(app: FastifyInstance, deps: V2RouteDependencies): void {
  app.register(async (scope) => {
    scope.get('/bridge', async () => ({
      ok: true,
      adapter: await deps.adapter.getStatus(),
    }));

    scope.get('/legacy-sessions', async () => {
      const result = await deps.adapter.listSessions();
      return {
        ok: true,
        ...result,
      };
    });
  }, { prefix: '/v2/domain' });
}
