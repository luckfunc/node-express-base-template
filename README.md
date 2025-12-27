# Node Express Base Template

A lightweight, TypeScript-first Express starter with clear architecture, sensible defaults, and ready-to-use tooling.

## Quick start (pnpm)

```bash
pnpm install
pnpm dev
```

Available scripts:
- `pnpm dev` – start dev server with restart on change
- `pnpm build` – compile TypeScript to `dist`
- `pnpm start` – run compiled server
- `pnpm test` – run tests with Vitest

## Environment

Create a `.env` file if needed:

```
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

## Project layout

```
src/
  app.ts            # Express app wiring
  server.ts         # HTTP server + lifecycle
  config/env.ts     # Environment loading/validation
  middleware/       # Request logging, errors, not-found
  routes/           # Route definitions (health, examples)
  controllers/      # Handlers with business logic
  utils/logger.ts   # Simple level-based logger
```

Add new routes under `src/routes` and keep handlers in `src/controllers` for separation of concerns. Error handling and logging are centralized so feature code stays lean.
