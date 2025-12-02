# Nest + Next.js Monorepo (npm workspaces)

This repository is a small **monorepo** that combines:

- **apps/web** – Next.js 16 frontend (App Router)
- **apps/api** – NestJS API server (exposes `/api/hello`)
- **packages/ui** – shared React UI components (e.g. `Header`, `Button`)
- **packages/shared** – shared utilities and types (e.g. `nowISO`, `ApiResponse`)

The apps and packages are wired together via **npm workspaces** defined in the root `package.json`.

## Getting started

From the repo root:

```bash
npm run bootstrap   # install dependencies for all workspaces
npm run dev         # start Next.js web + NestJS API together
```

Then open:

- Web app: http://localhost:3000
- API JSON: http://localhost:3333/api/hello
