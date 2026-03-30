import type { SessionSummary } from '../../lib/types';

type SessionListProps = {
  sessions: SessionSummary[];
  isLoading: boolean;
  error: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string) => void;
  onCreateSession: () => void | Promise<void>;
};

export function SessionList({
  sessions,
  isLoading,
  error,
  selectedSessionId,
  onSelectSession,
  onCreateSession,
}: SessionListProps) {
  return (
    <section className="panel panel-list">
      <div className="panel-header">
        <h2>Sessions</h2>
        <button type="button" className="panel-action" onClick={() => void onCreateSession()}>
          New
        </button>
      </div>
      <div className="panel-header panel-header-subtle">
        <span>{sessions.length} total</span>
      </div>
      {isLoading ? <div className="panel-empty">Loading sessions…</div> : null}
      {error ? <div className="panel-error">{error}</div> : null}
      {!isLoading && sessions.length === 0 ? (
        <div className="panel-empty">No sessions yet.</div>
      ) : null}
      <div className="session-list">
        {sessions.map((session) => (
          <button
            key={session.id}
            type="button"
            className={session.id === selectedSessionId ? 'session-card active' : 'session-card'}
            onClick={() => onSelectSession(session.id)}
          >
            <span className="session-card-title">{session.name || 'Untitled session'}</span>
            <span className="session-card-meta">
              {session.tool || 'codex'}
              {session.updatedAt ? ` · ${new Date(session.updatedAt).toLocaleString()}` : ''}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
