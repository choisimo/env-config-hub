# Config Sync Forge

Modern Vite + React + TypeScript + Tailwind + shadcn/ui starter for building configurable dashboards and UIs.

## Overview
- Build tool: Vite
- UI: React 18 with TypeScript
- Styling: Tailwind CSS, tailwind-merge, tailwindcss-animate
- Component system: shadcn/ui (Radix primitives), custom `src/components/ui/*`
- Routing: react-router-dom
- State/Server caching: @tanstack/react-query
- Forms/Validation: react-hook-form + zod
- Charts: recharts

## Project Structure
```
Images/
  demo-1.png              # Example screenshot / demo
public/
  ...                     # Static assets
src/
  components/ui           # shadcn/ui wrapped components
  components/ConfigHub.tsx
  hooks                   # custom hooks
  lib/utils.ts            # helpers
  pages/Index.tsx         # landing page
  pages/NotFound.tsx
  App.tsx, main.tsx       # app entry
```

## Demo
Below is a quick peek at the UI:

![Demo Screenshot](Images/demo-1.png)

> If the image above does not render on GitHub, ensure the relative path `Images/demo-1.png` exists in the repository (case-sensitive).

## Getting Started

### Prerequisites
- Node.js 18+ (or Bun, optionally)

### Install
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open the printed local URL (typically http://localhost:5173).

### Build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Scripts
- dev: start Vite dev server
- build: production build
- build:dev: development-optimized build
- preview: preview built app
- lint: run ESLint

## Tech Notes
- shadcn/ui components live under `src/components/ui/` and wrap Radix UI primitives. Prefer using these to maintain consistent styling and behavior.
- TailwindCSS is configured via `tailwind.config.ts` and `postcss.config.js`.
- Pages are plain React components mounted via `react-router-dom`.
- Query client (TanStack Query) ready for data fetching and caching patterns.

## Contributing
1. Create a feature branch
2. Commit with clear messages
3. Open a pull request

## License
MIT
