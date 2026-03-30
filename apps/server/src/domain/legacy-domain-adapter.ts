import type { ServerConfig } from '../config.js';

export interface LegacyDomainAdapterStatus {
  ready: boolean;
  source: 'legacy-http-bridge' | 'stub';
  note: string;
  origin?: string;
}

export interface SessionMessage {
  id: string;
  role: string;
  content: string;
}

export interface SessionRecord {
  id: string;
  name: string;
  tool?: string;
  created?: string;
  updatedAt?: string;
  description?: string;
  activity?: Record<string, unknown>;
  queuedMessages?: Array<{ requestId?: string; text?: string }>;
  messages?: SessionMessage[];
  [key: string]: unknown;
}

export interface LegacyDomainAdapter {
  readonly name: 'legacy-domain-adapter';
  getStatus(): Promise<LegacyDomainAdapterStatus>;
  getAuthInfo(): Promise<Record<string, unknown>>;
  listSessions(): Promise<{ sessions: SessionRecord[]; archivedCount?: number }>;
  getSession(sessionId: string): Promise<{ session: SessionRecord }>;
  getSessionEvents(sessionId: string): Promise<{ sessionId: string; filter: string; events: Array<Record<string, unknown>> }>;
  createSession(payload: Record<string, unknown>): Promise<{ session: SessionRecord }>;
  sendMessage(sessionId: string, payload: Record<string, unknown>): Promise<Record<string, unknown>>;
}

function trimString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function stripCookieAttributes(setCookieHeader: string): string {
  return setCookieHeader
    .split(',')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith('session_token='))
    ?.split(';')[0]
    || '';
}

function mapVisibleEventsToMessages(events: Array<Record<string, unknown>>): SessionMessage[] {
  return events
    .filter((event) => event?.type === 'message' && typeof event?.content === 'string')
    .map((event) => ({
      id: trimString(event.id) || `evt_${String(event.seq ?? '')}` || crypto.randomUUID(),
      role: trimString(event.role) || 'assistant',
      content: trimString(event.content),
    }))
    .filter((message) => message.content);
}

export function createLegacyDomainAdapter(config: ServerConfig): LegacyDomainAdapter {
  let sessionCookie = '';

  async function ensureSessionCookie(forceRefresh = false): Promise<string> {
    if (sessionCookie && !forceRefresh) return sessionCookie;
    if (!config.legacyToken) {
      throw new Error('Missing ENJOYLIFE_LEGACY_API_TOKEN and no local auth.json token fallback was found');
    }

    const response = await fetch(`${config.legacyOrigin}/?token=${encodeURIComponent(config.legacyToken)}`, {
      redirect: 'manual',
    });
    const nextCookie = stripCookieAttributes(response.headers.get('set-cookie') || '');
    if (!nextCookie) {
      throw new Error('Failed to establish a legacy owner session cookie');
    }
    sessionCookie = nextCookie;
    return sessionCookie;
  }

  async function requestJson<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
    const cookie = await ensureSessionCookie();
    const response = await fetch(`${config.legacyOrigin}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookie,
        ...(init.headers || {}),
      },
    });

    if (response.status === 401 && retry) {
      await ensureSessionCookie(true);
      return requestJson<T>(path, init, false);
    }

    const text = await response.text();
    const payload = text
      ? JSON.parse(text)
      : {};

    if (!response.ok) {
      throw new Error(payload?.error || `Legacy request failed: ${response.status}`);
    }

    return payload as T;
  }

  return {
    name: 'legacy-domain-adapter',
    async getStatus() {
      if (!config.legacyToken) {
        return {
          ready: false,
          source: 'stub',
          note: 'Missing legacy token. Set ENJOYLIFE_LEGACY_API_TOKEN or provide a local auth.json token.',
        };
      }

      await ensureSessionCookie();
      return {
        ready: true,
        source: 'legacy-http-bridge',
        origin: config.legacyOrigin,
        note: 'Enjoylife is currently bridging the legacy owner API over HTTP while v2 routes are being migrated.',
      };
    },
    async getAuthInfo() {
      return requestJson<Record<string, unknown>>('/api/auth/me');
    },
    async listSessions() {
      return requestJson<{ sessions: SessionRecord[]; archivedCount?: number }>('/api/sessions');
    },
    async getSession(sessionId: string) {
      const encoded = encodeURIComponent(sessionId);
      const [detail, eventEnvelope] = await Promise.all([
        requestJson<{ session: SessionRecord }>(`/api/sessions/${encoded}`),
        requestJson<{ sessionId: string; filter: string; events: Array<Record<string, unknown>> }>(
          `/api/sessions/${encoded}/events?filter=visible`,
        ),
      ]);

      return {
        session: {
          ...detail.session,
          messages: mapVisibleEventsToMessages(eventEnvelope.events || []),
        },
      };
    },
    async getSessionEvents(sessionId: string) {
      return requestJson<{ sessionId: string; filter: string; events: Array<Record<string, unknown>> }>(
        `/api/sessions/${encodeURIComponent(sessionId)}/events?filter=visible`,
      );
    },
    async createSession(payload: Record<string, unknown>) {
      return requestJson<{ session: SessionRecord }>('/api/sessions', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
    async sendMessage(sessionId: string, payload: Record<string, unknown>) {
      return requestJson<Record<string, unknown>>(`/api/sessions/${encodeURIComponent(sessionId)}/messages`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
  };
}
