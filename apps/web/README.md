# Enjoylife Web

This is the new frontend skeleton for Enjoylife.

Stack:

- React 19
- Vite 5
- TypeScript
- TanStack Query for server state
- Zustand for local UI state

## State model

- Server truth: React Query
- Local UI preferences: Zustand
- Derived screen state: feature hooks under `src/features/`

## Run

```bash
cd apps/web
npm install
npm run dev
```

Build:

```bash
npm run build
```

API base URL defaults to the legacy local runtime. Override it with `VITE_API_BASE_URL` when needed.
