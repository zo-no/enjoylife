import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createSession, getSessionList, getSessionDetail } from './lib/api';
import { queryKeys } from './lib/query-keys';
import { queryClient } from './lib/query-client';
import { useUiStore } from './state/ui-store';
import { SessionList } from './features/sessions/SessionList';
import { SessionDetail } from './features/sessions/SessionDetail';
import { Composer } from './features/sessions/Composer';

export function App() {
  const selectedSessionId = useUiStore((state) => state.selectedSessionId);
  const setSelectedSessionId = useUiStore((state) => state.setSelectedSessionId);
  const { data: sessionList = [], isLoading, error } = useQuery({
    queryKey: queryKeys.sessions.list(),
    queryFn: getSessionList,
    staleTime: 10_000,
  });

  const firstSessionId = sessionList[0]?.id ?? null;

  useEffect(() => {
    if (!selectedSessionId && firstSessionId) {
      setSelectedSessionId(firstSessionId);
    }
  }, [firstSessionId, selectedSessionId, setSelectedSessionId]);

  const detailQuery = useQuery({
    queryKey: queryKeys.sessions.detail(selectedSessionId || ''),
    queryFn: () => getSessionDetail(selectedSessionId || ''),
    enabled: Boolean(selectedSessionId),
    staleTime: 5_000,
  });

  const handleCreateSession = async () => {
    const session = await createSession();
    await queryClient.invalidateQueries({ queryKey: queryKeys.sessions.list() });
    setSelectedSessionId(session.id);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-kicker">Enjoylife</div>
          <h1>Session-first control plane</h1>
          <p>React Query 负责服务端真相，Zustand 只管本地 UI 状态。</p>
        </div>
        <SessionList
          sessions={sessionList}
          isLoading={isLoading}
          error={error instanceof Error ? error.message : ''}
          selectedSessionId={selectedSessionId}
          onSelectSession={setSelectedSessionId}
          onCreateSession={handleCreateSession}
        />
      </aside>
      <main className="workspace">
        <SessionDetail
          session={detailQuery.data || null}
          isLoading={detailQuery.isLoading}
          error={detailQuery.error instanceof Error ? detailQuery.error.message : ''}
        />
        <Composer sessionId={selectedSessionId || ''} />
      </main>
    </div>
  );
}
