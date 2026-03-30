# Architecture

## Principles

- Build v2 as a standalone project, not as another layer inside the legacy repo.
- Keep the product session-first.
- Keep server truth and client UI state clearly separated.
- Use frameworks for structure, not for accidental complexity.

## Directory contract

```text
apps/
  server/   Fastify backend
  web/      React frontend
docs/       Architecture + migration notes
```

## State model

Backend:

- session metadata
- run state
- derived activity

Frontend:

- server state in React Query
- local UI-only state in Zustand
- derived screen state in feature components/hooks

## Migration contract

- `apps/server/src/domain/legacy-domain-adapter.ts` is the only place allowed to know how v2 talks to the legacy Session/Run truth.
- `apps/web` should never import from the legacy repo directly.
- When a feature is migrated, prefer implementing it in v2 first instead of extending the old UI.
