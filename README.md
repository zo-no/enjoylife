# Enjoylife

Enjoylife is the new standalone workspace for the session-first AI control plane rewrite.

This repository intentionally starts as a clean v2 project instead of continuing to grow inside the legacy MelodySync tree. The goal is to keep the new codebase small, framework-based, and easy to maintain while the old runtime remains available for comparison and migration.

## Repository layout

- `apps/server` — Fastify + TypeScript backend shell
- `apps/web` — React + Vite + TypeScript frontend shell
- `docs/` — architecture and migration notes

## Current status

- `apps/server` is a clean backend skeleton with route registration and a legacy-domain adapter seam.
- `apps/web` is a clean frontend skeleton with session list, session detail, compose, and create-session shells.
- The legacy-domain bridge is still a stub. The next migration step is to wire the current Session/Run truth into `apps/server`.

## Validation mode

Right now the fastest way to validate the new UI shell is:

- run `apps/web` as the new frontend
- point it at the legacy local API on `http://127.0.0.1:7760`
- run `apps/server` separately as the new backend skeleton on `http://127.0.0.1:8780`

This keeps the session main flow available while v2 backend routes are still being migrated.

For local HTTP-only validation, you can also run a second legacy backend with:

```bash
SECURE_COOKIES=0 CHAT_PORT=7761 node chat-server.mjs
```

Then start the new frontend with:

```bash
ENJOYLIFE_LEGACY_API_ORIGIN=http://127.0.0.1:7761 npm run dev:web
```

## Local development

Backend:

```bash
npm run dev:server
```

Frontend:

```bash
npm run dev:web
```

Type checks:

```bash
npm run typecheck:server
npm run typecheck:web
```

Build the frontend:

```bash
npm run build:web
```
