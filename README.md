# Ingot Website

[![CI](https://github.com/0deans/ingot-web/actions/workflows/ci.yml/badge.svg)](https://github.com/0deans/ingot-web/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/site-ingot.0dean.me-ff8c1d?labelColor=16211a)](https://ingot.0dean.me)
[![Ingot Release](https://img.shields.io/github/v/release/0deans/ingot?label=ingot&color=34d399&labelColor=16211a)](https://github.com/0deans/ingot/releases/latest)
[![Hosted on Cloudflare Workers](https://img.shields.io/badge/hosted-Cloudflare_Workers-f38020?labelColor=16211a&logo=cloudflareworkers&logoColor=f38020)](https://ingot.0dean.me)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-f5c469?labelColor=16211a)](LICENSE)

[![Ingot – Open-Source Minecraft Launcher & Server Host](public/og-image.jpg)](https://ingot.0dean.me)

Landing site for [Ingot](https://github.com/0deans/ingot), a free, open-source Minecraft launcher and server host crafted in Rust, Tauri, and React for Windows, macOS, Linux, and Android.

## What's Inside

- **Live release integration** — fetches published builds from the GitHub Releases API (cached in `sessionStorage` with an explicit fallback to a bundled snapshot in `src/features/downloads/releases.json`).
- **Automatic OS detection** — pre-selects the visitor's platform (Windows, macOS, Linux, or Android) across the hero download box, footer CTA, and release archive dialog via an SSR-safe `useSyncExternalStore` hook while preserving manual tab overrides.
- **Interactive app preview** — synchronized desktop and Android screenshots with smooth tab transitions and a lazy-loaded fullscreen viewer supporting pan, wheel/pinch zoom, and keyboard navigation.
- **Engines & server cores showcase** — highlights 7 client engines/loaders, 10 interactive server cores, capability pillars, and paired-device remote access grants.
- **Atmospheric pixel-art scenes** — responsive `16:9` desktop and `3:4` portrait WebP backdrops with `<picture>` breakpoint gating, `matchMedia`-gated SVG warp regions, and CSS ambient effects.
- **Performance & SEO** — statically prerendered `/` route, `<LazyMotion strict>` with `m.*`, lazy-loaded dialogs/viewer, Rolldown vendor chunk splitting, Open Graph/Twitter preview assets, `SoftwareApplication` JSON-LD, `robots.txt`, and built-in TanStack Start sitemap generation when `VITE_SITE_URL` is set.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | TanStack Start, TanStack Router, React 19, Vite 8 |
| Styling & UI | Tailwind CSS v4, Base UI, `class-variance-authority`, Lucide React |
| Animation | Motion (`LazyMotion` + `domAnimation`) |
| Tooling | TypeScript 7, `oxlint` (`oxlint-tailwindcss`), `oxfmt`, Vitest, pnpm |

## Project Structure

```text
plugins/            # Vite build plugin for appending Sitemap to robots.txt
public/             # Optimized WebP scenes, screenshots, loader icons, OG/favicons, manifest
scripts/            # Release snapshot sync script (sync-releases.ts)
src/
  features/
    downloads/      # Live GitHub releases, OS detection, format popover, archive dialog
    home/           # Hero, platform download box, engines & server core showcase
    preview/        # Synchronized device preview gallery and fullscreen zoom viewer
    shell/          # Header, footer, Motion setup, active tab indicator, smooth hash scroll
  routes/           # TanStack Start root document and index route
  shared/           # Reusable UI primitives, error views, SEO metadata helpers
  styles/           # Tailwind v4 theme tokens, font declarations, and animations
tests/              # Vitest unit and component tests
```

## Getting Started

Requires Node.js (see `.nvmrc`) and `pnpm`.

```bash
pnpm install
pnpm dev
```

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm check` | Run `oxlint`, `oxfmt --check`, and `tsc --noEmit` |
| `pnpm fix` | Auto-fix lint issues and format with `oxfmt` |
| `pnpm typecheck` | Run TypeScript (`tsc --noEmit`) |
| `pnpm lint` | Run `oxlint` (including `oxlint-tailwindcss`) |
| `pnpm format` | Format files with `oxfmt` |
| `pnpm test` | Run Vitest unit and component tests |
| `pnpm sync-releases` | Refresh `src/features/downloads/releases.json` from GitHub Releases |
| `pnpm build:offline` | Prerender and typecheck using the bundled release snapshot |
| `pnpm build` | Sync latest releases, then run `pnpm build:offline` |
| `pnpm preview` | Preview the production build locally |

### Environment Variables

Copy `.env.example` if configuring a production deployment:

```bash
VITE_SITE_URL=https://your-domain.example
```

When `VITE_SITE_URL` is set at build time, the build automatically emits:
- `<link rel="canonical">`, `og:url`, and absolute `og:image` / `twitter:image` / JSON-LD URLs
- `dist/client/sitemap.xml` via TanStack Start's built-in sitemap generator
- A `Sitemap:` directive in `dist/client/robots.txt` via `plugins/robotsSitemapPlugin.ts`

When unset, no canonical or sitemap domain is fabricated.

## Deployment (Cloudflare Workers — Static Assets)

The repo includes [wrangler.jsonc](wrangler.jsonc) configured to serve the prerendered `dist/client` directory via Cloudflare Workers Static Assets with `not_found_handling: "404-page"` (no SSR Worker required).

| Setting | Value |
| --- | --- |
| Build command | `pnpm run build:offline` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| `VITE_SITE_URL` | `https://your-domain.example` (build variable) |
| `NODE_VERSION` | `22` (only if the build image does not provide the version in `.nvmrc`) |

`pnpm run build:offline` avoids GitHub API rate limits during deploys because `ReleasesProvider` fetches the latest published releases live in the browser (falling back to `src/features/downloads/releases.json`). The build automatically includes `public/_headers` (security headers and cache rules) and prerenders `dist/client/404.html` with `noindex, nofollow` so Cloudflare returns HTTP `404` on unknown routes instead of falling back to `index.html`.

## Related Project

- Launcher & server host repository: [0deans/ingot](https://github.com/0deans/ingot)
- Latest builds & changelog: [GitHub Releases](https://github.com/0deans/ingot/releases)

## License

Released under the [GNU General Public License v3.0](LICENSE).

Independent open-source software. Not affiliated with or approved by Mojang or Microsoft.
