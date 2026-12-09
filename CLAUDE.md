# data-ui

A React Router v7 full-stack app for displaying IoT/sensor data dashboards (chicken coop monitoring, germinator, etc.).

## Stack

- **Framework**: React Router v7 (SSR enabled)
- **UI**: React 19, TailwindCSS v4
- **Charts**: Recharts
- **Icons**: react-icons
- **Language**: TypeScript
- **Build**: Vite
- **Dev server**: `npm run dev` (port 5173)

## Commands

```bash
npm run dev        # Start dev server with HMR
npm run build      # Production build
npm run typecheck  # Type check (react-router typegen + tsc)
npm run lint       # ESLint 9 (eslint.config.js); CI runs it with --max-warnings=0
```

Node 24 everywhere: `.nvmrc`, `engines`, `@types/node`, the Dockerfile and `NODE_VERSION` in the workflows.

## Project Structure

```
app/
  components/     # Shared components (Card, Navbar, CoopHeader, charts)
  routes/
    home/         # Home/landing page
    nulay/        # NuLay coop monitoring dashboard
    germinator/   # Germinator dashboard
  types.ts        # Shared TypeScript types
  utils/          # Utility functions
data/             # Local data files
```

## Pre-commit Hooks

Uses `pre-commit` with:
- trailing-whitespace, end-of-file-fixer, check-yaml, check-added-large-files
- ESLint (the project's own install, `npx eslint --max-warnings=0`) on JS/TS files
- TypeScript type check (`tsc --noEmit`) on TS/TSX files
- conventional-pre-commit on commit messages (types: feat, fix, docs, style, refactor, test, chore, ci, build; `commitlint.config.js` allows the same)

All pre-commit checks must pass before committing.

## CI (`.github/workflows/`)

- `ci.yml`: lint, typecheck, build; also called by `deploy.yml`, so an image is only pushed after it passes
- `commitlint.yml`, `dependency-review.yml`, `zizmor.yml`, `argus.yml` (OpenGrep, Gitleaks, Syft SBOM)
- All actions are pinned to full commit SHAs with a version comment; Dependabot (`.github/dependabot.yml`) keeps them current.

## Conventions

- Components use `.tsx`, utilities use `.ts`
- Tailwind for all styling
- Route files at `app/routes/<name>/index.tsx`
- Chart components follow naming pattern: `Coop<Type>Chart.tsx`
