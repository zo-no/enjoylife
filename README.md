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

Right now the main-flow copy works like this:

- `apps/web` talks only to Enjoylife's own `/api`
- `apps/server` bridges those calls into the legacy owner API
- the legacy Session/Run truth remains untouched while v2 is migrated route-by-route

For local validation:

```bash
ENJOYLIFE_LEGACY_API_TOKEN=YOUR_TOKEN npm run dev:server
npm run dev:web
```

If `ENJOYLIFE_LEGACY_API_TOKEN` is omitted, the server also tries to read a token from:

- `~/.config/melody-sync/auth.json`
- `~/.config/remotelab/auth.json`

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
