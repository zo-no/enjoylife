# Enjoylife Server

This directory contains the standalone backend skeleton for Enjoylife.

Design goals:

- keep the legacy runtime outside this repository while the new server is built
- use a mature framework with clear route registration and an app factory
- leave a clean bridge point for the legacy Session/Run domain

## Structure

- `src/server.ts` bootstraps the process
- `src/app.ts` builds the Fastify application
- `src/routes/health.ts` exposes readiness and liveness checks
- `src/routes/domain.ts` contains the v2 route registration surface
- `src/domain/legacy-domain-adapter.ts` is the entry point for reusing the old domain later

## Run

From this directory:

```bash
npm install
npm run dev
```

Type check:

```bash
npm run typecheck
```

Default runtime settings:

- host: `127.0.0.1`
- port: `8780`

Health endpoints:

- `GET /healthz`
- `GET /readyz`

Legacy bridge endpoints:

- `GET /v2/domain/bridge`
- `GET /v2/domain/legacy-sessions`

The legacy bridge is intentionally a stub for now. The next migration step is to wire the current Session/Run truth into that adapter without letting legacy details leak into route handlers.
