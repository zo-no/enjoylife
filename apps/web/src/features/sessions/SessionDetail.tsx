import type { SessionDetail as SessionDetailModel } from '../../lib/types';

type SessionDetailProps = {
  session: SessionDetailModel | null;
  isLoading: boolean;
  error: string;
};

export function SessionDetail({ session, isLoading, error }: SessionDetailProps) {
  return (
    <section className="panel panel-detail">
      <div className="panel-header">
        <h2>Session detail</h2>
        <span>{session?.activity?.run?.state || 'idle'}</span>
      </div>
      {isLoading ? <div className="panel-empty">Loading detail…</div> : null}
      {error ? <div className="panel-error">{error}</div> : null}
      {!session && !isLoading ? (
        <div className="panel-empty">Pick a session to inspect the thread.</div>
      ) : null}
      {session ? (
        <div className="detail-grid">
          <div className="detail-card">
            <span>Title</span>
            <strong>{session.name || 'Untitled session'}</strong>
          </div>
          <div className="detail-card">
            <span>Tool</span>
            <strong>{session.tool || 'codex'}</strong>
          </div>
          <div className="detail-card">
            <span>Queue</span>
            <strong>{session.activity?.queue?.count ?? 0}</strong>
          </div>
          <div className="detail-card detail-card-wide">
            <span>Latest content</span>
            <p>{session.description || 'No session description yet.'}</p>
          </div>
        </div>
      ) : null}
      {session?.messages?.length ? (
        <div className="message-stream">
          {session.messages.slice(-8).map((message) => (
            <article key={message.id} className={`message-row ${message.role}`}>
              <span>{message.role}</span>
              <p>{message.content}</p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
