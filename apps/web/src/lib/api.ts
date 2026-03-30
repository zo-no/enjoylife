import type { SessionDetail, SessionListResponse, SessionSummary } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  const text = await response.text();
  const payload = text ? (() => {
    try {
      return JSON.parse(text);
    } catch {
      return { error: text };
    }
  })() : null;

  if (!response.ok) {
    throw new ApiError(payload?.error || response.statusText || 'Request failed', response.status);
  }

  return payload as T;
}

export async function getSessionList(): Promise<SessionSummary[]> {
  const data = await requestJson<SessionListResponse>('/api/sessions');
  return data.sessions || [];
}

export async function getSessionDetail(sessionId: string): Promise<SessionDetail> {
  const data = await requestJson<{ session: SessionDetail }>(`/api/sessions/${encodeURIComponent(sessionId)}`);
  return data.session;
}

export async function createSession(): Promise<SessionDetail> {
  const data = await requestJson<{ session: SessionDetail }>('/api/sessions', {
    method: 'POST',
    body: JSON.stringify({
      folder: '~',
      tool: 'codex',
      name: 'New session',
    }),
  });
  return data.session;
}

export async function sendSessionMessage(sessionId: string, text: string): Promise<void> {
  await requestJson(`/api/sessions/${encodeURIComponent(sessionId)}/messages`, {
    method: 'POST',
    body: JSON.stringify({
      requestId: crypto.randomUUID(),
      text,
    }),
  });
}
