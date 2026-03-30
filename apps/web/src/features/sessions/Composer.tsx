import { useState, type ChangeEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sendSessionMessage } from '../../lib/api';
import { queryKeys } from '../../lib/query-keys';

type ComposerProps = {
  sessionId: string;
};

export function Composer({ sessionId }: ComposerProps) {
  const [text, setText] = useState('');
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (value: string) => sendSessionMessage(sessionId, value),
    onSuccess: async () => {
      setText('');
      await queryClient.invalidateQueries({ queryKey: queryKeys.sessions.all() });
      if (sessionId) {
        await queryClient.invalidateQueries({ queryKey: queryKeys.sessions.detail(sessionId) });
      }
    },
  });

  const disabled = !sessionId || mutation.isPending;

  return (
    <section className="panel panel-compose">
      <div className="panel-header">
        <h2>Compose</h2>
        <span>{sessionId ? 'ready' : 'no session selected'}</span>
      </div>
      <textarea
        className="compose-input"
        value={text}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value)}
        placeholder="Describe the work, paste context, or add follow-up instructions."
        rows={6}
        disabled={!sessionId}
      />
      <div className="compose-actions">
        <button
          type="button"
          className="compose-primary"
          disabled={disabled || text.trim().length === 0}
          onClick={() => mutation.mutate(text.trim())}
        >
          {mutation.isPending ? 'Sending…' : 'Send'}
        </button>
        <p>
          {sessionId
            ? 'The shell is wired for the real message submission endpoint.'
            : 'Select a session before sending.'}
        </p>
      </div>
      {mutation.error instanceof Error ? <div className="panel-error">{mutation.error.message}</div> : null}
    </section>
  );
}
