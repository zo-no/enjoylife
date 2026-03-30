import type { FastifyInstance } from 'fastify';
import type { LegacyDomainAdapter } from '../domain/legacy-domain-adapter.js';

export interface ApiRouteDependencies {
  adapter: LegacyDomainAdapter;
}

export function registerApiRoutes(app: FastifyInstance, deps: ApiRouteDependencies): void {
  app.get('/api/auth/me', async () => deps.adapter.getAuthInfo());

  app.get('/api/sessions', async () => deps.adapter.listSessions());

  app.post('/api/sessions', async (request) => {
    const body = (request.body && typeof request.body === 'object')
      ? request.body as Record<string, unknown>
      : {};
    return deps.adapter.createSession(body);
  });

  app.get('/api/sessions/:sessionId', async (request) => {
    const { sessionId } = request.params as { sessionId: string };
    return deps.adapter.getSession(sessionId);
  });

  app.get('/api/sessions/:sessionId/events', async (request) => {
    const { sessionId } = request.params as { sessionId: string };
    return deps.adapter.getSessionEvents(sessionId);
  });

  app.post('/api/sessions/:sessionId/messages', async (request) => {
    const { sessionId } = request.params as { sessionId: string };
    const body = (request.body && typeof request.body === 'object')
      ? request.body as Record<string, unknown>
      : {};
    return deps.adapter.sendMessage(sessionId, body);
  });
}
