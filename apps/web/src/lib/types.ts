export type SessionActivity = {
  run: {
    state: 'idle' | 'running' | 'failed' | 'completed' | 'cancelled' | string;
    phase?: string | null;
    startedAt?: string | null;
    runId?: string | null;
    cancelRequested?: boolean;
  };
  queue: {
    state: 'idle' | 'queued' | string;
    count: number;
  };
  rename?: {
    state?: string;
    error?: string | null;
  };
  compact?: {
    state?: string;
  };
};

export type SessionSummary = {
  id: string;
  name: string;
  tool?: string;
  updatedAt?: string;
  created?: string;
};

export type SessionMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system' | string;
  content: string;
};

export type SessionDetail = SessionSummary & {
  description?: string;
  group?: string;
  activity?: SessionActivity;
  messages?: SessionMessage[];
  queuedMessages?: Array<{ requestId?: string; text?: string }>;
};

export type SessionListResponse = {
  sessions: SessionSummary[];
  archivedCount?: number;
};
