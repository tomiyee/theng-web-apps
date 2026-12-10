# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

pnpm workspace (`apps/*`). Currently one app, `apps/web`. Run these from the repo root. They forward to `web` via `pnpm --filter web`:

- `pnpm dev`: Vite dev server
- `pnpm build`: `tsc -b && vite build` (the type check runs as part of the build)
- `pnpm lint`: ESLint (flat config, typescript-eslint + react-hooks)
- `pnpm style`: Prettier write across the repo
- `pnpm deploy`: build and publish `apps/web/dist` to GitHub Pages via `gh-pages`

The project has no test framework.

## Architecture

`apps/web` is a React 18 + TypeScript + Vite PWA that hosts a set of small, independent mini-apps. MUI v6 (Emotion) handles the UI.

- **Base path**: the app is served under `/theng-web-apps` on GitHub Pages. `vite.config.ts` (`base`, PWA manifest `start_url`/`scope`) and `BASE_URL` in `src/constants.ts` must stay in sync.
- **Routing**: `src/routes/routes.tsx` defines one `createBrowserRouter` tree. Each mini-app is a lazily loaded child route under `MainLayout`. `MainLayout` provides the MUI theme (`src/routes/theme.ts`), the `NavBar`, and the `Suspense` boundary. To add a mini-app, create `src/views/<Name>/<Name>.tsx` with a default export, add a lazy route, and link it from `views/Landing`.
- **Views**: each folder in `src/views/` is self-contained (components, utils, and state for that mini-app). `src/components/` holds shared wrappers (`Select`, `FloatField`, `DynamicGrid`, `NavBar`).
- **State**: local React state by default. Zustand is used where a view needs a store (for example `RicePurity/useRicePurityStore.ts`).
- **PWA**: `vite-plugin-pwa` with auto-update and Workbox runtime caching is configured in `vite.config.ts`.

## Conventions

- Prettier config is in `.prettierrc.json` (single quotes, width per that file). Run `pnpm style` before committing.
- React components follow the user's `style` skill: an explicit props type, a one-line JSDoc per prop, a component JSDoc with `@example`, and props-spread destructuring.
