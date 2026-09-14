# Shalom Uwagboe — Portfolio

A single-page portfolio site presenting Shalom Uwagboe's selected work, background, and contact details.

## Run & Operate

The portfolio is the app in this workspace. It imports nothing from the other packages (the
`@workspace/api-client-react` dependency in its `package.json` is unused), so the API server and
`lib/*` packages are template scaffolding.

- `pnpm --filter @workspace/portfolio run dev` — run the portfolio (dev server)
- `pnpm --filter @workspace/portfolio run build` — production build into `artifacts/portfolio/dist/public`
- `pnpm --filter @workspace/portfolio run serve` — serve the production build
- `pnpm --filter @workspace/portfolio run typecheck` — typecheck the portfolio only
- `pnpm run build` — typecheck + build every package
- Required env for every portfolio command: `PORT` and `BASE_PATH`. `vite.config.ts` throws
  without them. On Replit these come from `[services.env]` in
  `artifacts/portfolio/.replit-artifact/artifact.toml` (`PORT=21113`, `BASE_PATH=/`); set them
  yourself when running locally:
  - PowerShell: `$env:PORT="21113"; $env:BASE_PATH="/"`
  - bash: `PORT=21113 BASE_PATH=/ pnpm --filter @workspace/portfolio run dev`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Portfolio: React 19 + Vite 7, Tailwind CSS v4, wouter, framer-motion, lucide-react
- shadcn/ui primitives live in `artifacts/portfolio/src/components/ui` (mostly unused by the page)

## Where things live

- `artifacts/portfolio/src/pages/Home.tsx` — the entire page: content data and layout
- `artifacts/portfolio/src/components/portfolio/motion.tsx` — shared framer-motion primitives
  (`Reveal`, `RevealItem`, `MaskedLine`, `ScrollProgress`) and the easing/viewport constants
- `artifacts/portfolio/src/index.css` — design tokens plus all portfolio styles (`.portfolio-*`)
- `artifacts/portfolio/public/projects/` — project screenshots, 1408x768 each

## Architecture decisions

- The page is plain semantic HTML styled with hand-written CSS in `index.css`, not the shadcn/ui
  component set. Tailwind utilities appear only on the page shell.
- All motion is variant-driven: a parent carries `hidden`/`visible` variants and children inherit
  the label. Avoid giving a child its own `initial`/`whileInView` — it breaks that inheritance and
  the element can stay invisible.
- `useReducedMotion` swaps every entry animation for an opacity-only variant, and
  `ScrollProgress` renders nothing.
- Content is hardcoded in `Home.tsx` rather than fetched; there is no backend.

## Product

One page: intro, three selected projects, a short about section, capabilities, and contact.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `pnpm-workspace.yaml` `overrides` strips native binaries for platforms other than linux-x64
  (Replit) and win32-x64 (local dev). Building on macOS or ARM needs that platform's
  `@rollup/*`, `lightningcss-*`, `@tailwindcss/oxide-*` and `@esbuild/*` exclusions removed.
- `allowBuilds.esbuild` must stay `true`, or every pnpm command fails with
  `ERR_PNPM_IGNORED_BUILDS`.
- `public/opengraph.jpg` is a screenshot of the previous design and is not referenced by
  `index.html`. Regenerate it before adding social preview tags.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
