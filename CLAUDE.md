@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SILARHI.fr is the official website for SILARHI, a web development agency based in Toulouse, France. The site is built with Next.js 16 (App Router), React 19, TypeScript 7, and Tailwind CSS 4, serving as both a marketing showcase and a demonstration of technical quality.

### Tech Stack (Major Versions)

- **Framework**: Next.js 16 with Turbopack dev server
- **UI Library**: React 19
- **Language**: TypeScript 7
- **Styling**: Tailwind CSS 4 with @tailwindcss/postcss
- **Content**: MDX via next-mdx-remote 6 (RSC) + gray-matter 4
- **Forms**: react-hook-form 7
- **Animation**: CSS only (scroll-driven animations, Tailwind `animate-*` theme tokens), no animation library
- **Search**: fuse.js 7
- **Icons**: react-icons 5 (Lucide icons via react-icons/lu)
- **Theming**: next-themes 0.4
- **Utilities**: clsx 2, tailwind-merge 3, use-debounce 10
- **Tooling**: Biome 2 (JS/TS lint + format), Prettier 3 (CSS/Markdown/MDX/YAML only), Knip 6, size-limit, Husky + lint-staged
- **CI**: GitHub Actions (Node 26)
- **Hosting**: Vercel, behind Cloudflare

## Development Commands

### Setup & Development

pnpm is the package manager: its version is pinned by `packageManager` in `package.json`, and `pnpm-workspace.yaml` lists the dependencies allowed to run install scripts (`allowBuilds`; pnpm fails the install on a new unlisted one).

```bash
pnpm install          # Install dependencies
pnpm dev             # Start dev server with Turbopack at http://localhost:3000
pnpm build           # Build for production
pnpm start           # Start production server
```

### Code Quality

```bash
pnpm lint            # Biome check (lint + format) on src/ and scripts/
pnpm lint:fix        # Biome check with --write (autofix)
pnpm typecheck       # tsc --noEmit
pnpm knip            # Check for unused files, exports, and dependencies
pnpm test            # Vitest unit tests (test:watch to rerun on change)
pnpm lint-ci         # lint + typecheck + knip + validate:technologies + validate:clients + validate:images (what CI runs)
pnpm prettier        # Format CSS/SCSS/Markdown/MDX/YAML (prettier:check to only check)
pnpm size            # Check bundle size budgets (.size-limit.json, needs a prior `pnpm build`)
```

Tests are Vitest files next to the code they cover (`src/**/*.test.ts`, config in `vitest.config.mts`, which resolves the `@/` aliases). `collections.test.ts` loads the real `content/` directory, so a front matter error also fails the tests. Add or update a test with any change to `src/utils/` or `src/lib/`.

Biome formats JS/TS/JSON (4-space indent, 120 columns, single quotes, no semicolons, trailing commas es5); Prettier is only used for non-JS files. A Husky pre-commit hook runs `lint-staged`, which applies `biome check --write` to `*.{js,jsx,ts,tsx,mjs,cjs,json}` and `prettier --write` to `*.{css,scss,md,mdx,yaml,yml}`.

Biome also loads the GritQL plugins of `biome-plugins/`: `implicit-boolean.grit` rejects `prop={true}` in JSX (write `prop`), the opposite of what Biome's own `noImplicitBoolean` would ask.

### Content Validation

```bash
pnpm validate:technologies  # Technologies referenced by projects but undefined, or defined but unused
pnpm validate:clients       # Clients referenced by projects but undefined, or defined but unused
pnpm validate:images        # Images referenced in MDX but missing from public/, or unused in public/
pnpm validate:urls          # External URLs in content returning 404 or redirecting to another domain (not part of lint-ci)
pnpm generate:image-metadata # Write blur placeholder + width/height into MDX frontmatter
```

All scripts live in `scripts/` and run with `tsx`.

Run `pnpm knip` along with `pnpm lint` and `pnpm typecheck`. Knip detects:

- Unused files, exports, and types
- Unused or unlisted dependencies in package.json
- Duplicate exports

Fix any issues reported by knip before considering the code quality checks complete.

## Architecture & Structure

### TypeScript Configuration

- Path aliases: `@/*` maps to `./src/*`, `@/public/*` to `./public/*`
- Strict mode enabled
- Use the alias for imports: `import { cn } from '@/utils/lib'`
- Type definitions in `src/types/` (forms.ts, globals.d.ts)

## Coding Conventions

### General Principles

- **Functional components** with TypeScript
- Follow **Biome** (JS/TS/JSON) + **Prettier** (CSS/Markdown/MDX/YAML) configuration (runs automatically on commit)
- Write **self-documenting code** with clear variable names
- Use **async/await** over `.then()` syntax
- Branch naming: `feature/…`, `fix/…`, `content/…`
- Commit messages: imperative style ("Add hero section" not "Added…")

### Accessibility & SEO

- Always use semantic HTML (`<button>`, `<nav>`, `<header>`, etc.)
- Include alt text for images
- Optimize metadata via Next.js `metadata` API in layout/page files
- Use `aria-*` attributes when relevant

## Topic Rules

Detailed conventions live in `.claude/rules/` and load automatically when a matching file is read. When planning or
starting something new before opening such a file, read the rule first.

| Rule                | Covers                                                                          | Loads with                                                                                      |
| ------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `routing.md`        | App Router pages, static params, redirects, adding a page and its sitemap entry | `src/app`, `next.config.mjs`                                                                    |
| `legal-pages.md`    | `LegalLayout`, the four legal pages, regenerating `public/pdf/CGV.pdf`          | the legal page routes, `src/components/legal-*`, `src/utils/legal-pages.ts`, `public/pdf`, …    |
| `analytics.md`      | Umami script, `track()`, `data-analytics-*` markup, the goal events             | `src/utils/analytics.ts`, `src/components/analytics.tsx`, `src/app/layout.tsx`, tracked links … |
| `content.md`        | MDX collections and their front matter, MDX pipeline, image metadata, a project | `content`, `scripts`, `public/images`, the collection getters of `src/utils`, `markdown.tsx`, … |
| `components.md`     | Component tree, UI and feature components, component guidelines, icons          | `src/components`, `src/providers`, `src/icons`                                                  |
| `styling.md`        | Tailwind and `cn()` rules, fonts, CSS-only animations                           | `src/**/*.tsx`, `src/app/globals.css`, `src/app/fonts.ts`, `src/utils/lib.ts`                   |
| `forms.md`          | react-hook-form pattern, `FormField`, Formspree, adding a field                 | `src/components/forms`, `contact-form.tsx`, `src/hooks/form.ts`, `src/types/forms.ts`           |
| `project-search.md` | Fuse.js search of `/projets`, debounced `?search=` param                        | `src/app/projets/page.tsx`, `projects-list-async.tsx`, `search-form.tsx`, `src/utils/url.ts`, … |
| `utilities.md`      | `src/utils` helpers, rehype plugin, JSON-LD schemas, `COMPANY_INFO`             | `src/utils`, `src/lib`, `src/components/json-ld.tsx`                                            |
| `ci.md`             | GitHub Actions workflows                                                        | `.github/workflows`, `.size-limit.json`                                                         |

Applies everywhere, even outside those paths:

- **Icons** come from `@/components/ui/icons`, never straight from `react-icons` (see `components.md`).
- **Classes**: Tailwind utilities, composed with `cn()` and its object syntax (`clsx` in client components and what they import), never a template literal or a ternary
  (see `styling.md`).
- **Company identity** (legal form, SIRET, address, phone, email…) comes from `COMPANY_INFO`, never hard-coded in a
  page (see `utilities.md`).
- **Analytics**: tracked links carry `data-analytics-*`, never Umami's `data-umami-event` (see `analytics.md`).
- **A new page** gets its `src/app/sitemap.ts` entry (see `routing.md`).
- **The CGV page or `COMPANY_INFO` changed**: bump `LEGAL_PAGE_UPDATES` and regenerate `public/pdf/CGV.pdf` (see
  `legal-pages.md`).

## CI & Deployment

The site is deployed on **Vercel**, behind **Cloudflare**. GitHub Actions workflows (`.github/workflows/`, all on Node 26):

Workflow details: `.claude/rules/ci.md`.

## Philosophy

Build with elegance, simplicity, and technical excellence. The SILARHI website is both a marketing showcase and a reflection of code quality. Prefer concise, readable code over clever tricks. Suggest reusable UI components instead of duplicating layout. Maintain a professional yet friendly tone in all content.
