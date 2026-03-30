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

    scope.get('/legacy-sessions', async (_request, reply) => {
      reply.code(501);
      return {
        ok: false,
        error: 'legacy_domain_not_wired',
        message: 'This route will be backed by the existing Session store in a later migration step.',
      };
    });
  }, { prefix: '/v2/domain' });
}
