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

### Content Validation

```bash
pnpm validate:technologies  # Technologies referenced by projects but undefined, or defined but unused
pnpm validate:clients       # Clients referenced by projects but undefined, or defined but unused
pnpm validate:images        # Images referenced in MDX but missing from public/, or unused in public/
pnpm validate:urls          # External URLs in content returning 404 or redirecting to another domain (not part of lint-ci)
pnpm generate:image-metadata # Write blur placeholder + width/height into MDX frontmatter
```

All scripts live in `scripts/` and run with `tsx`.

### CGV PDF

`public/pdf/CGV.pdf` is the CGV page printed by Chrome: the site hides its navbar, footer, tabs and table of contents in print (`print:hidden`), flattens the legal section cards and sets A4 margins (`@page` in `globals.css`). After any change to the CGV page or to `COMPANY_INFO`, bump the page's date in `LEGAL_PAGE_UPDATES` (`src/utils/legal-pages.ts`, also its sitemap `lastmod`), then regenerate the file from a production build:

```bash
pnpm build && pnpm start -p 3123
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=public/pdf/CGV.pdf http://localhost:3123/conditions-generales-de-vente
```

Run `pnpm knip` along with `pnpm lint` and `pnpm typecheck`. Knip detects:

- Unused files, exports, and types
- Unused or unlisted dependencies in package.json
- Duplicate exports

Fix any issues reported by knip before considering the code quality checks complete.

## Architecture & Structure

### Routing (Next.js App Router)

This project uses **Next.js 16 App Router** (not Pages Router):

- `src/app/page.tsx` - Home page, centred on custom business software: its sections live in `src/components/home/` (hero with a CSS-drawn app illustration, when custom software makes sense, kinds of applications with case studies, long-term clients, the services for an existing application, method, technical points, then the FAQ, which ends on a contact link just before the footer banner)
- `src/app/projets/page.tsx` - Projects listing with search, filters (`technology`, `category`, `industry`, `client`) and pagination, all driven by query params
- `src/app/projets/[slug]/page.tsx` - Dynamic project detail pages (+ `loading.tsx`)
- `src/app/technologies/page.tsx` - Technologies index: the most used ones (by project count), then all of them A–Z; a technology without published project has no page and is left out
- `src/app/technologies/[slug]/page.tsx` - Technology detail pages (projects using that tech, the service pages and the open-source packages tagged with it)
- `src/app/open-source/page.tsx` - SILARHI's open-source packages, each linking to its documentation site (`<slug>.silarhi.dev`, or its GitHub README while it has none), GitHub and Packagist (Docker Hub for the Docker images)
- `src/app/[slug]/page.tsx` - Service pages, one per published file in `content/services/` (static, unknown slugs 404); `opengraph-image.tsx` next to it draws each page's share image (title + category, Montserrat Bold from `assets/fonts/`)
- `src/app/contact/page.tsx` - Contact form with Formspree integration
- `src/app/mentions-legales/page.tsx` - Legal notices page (forwards the old `#donnees-personnelles` and `#cookies` anchors to their new pages)
- `src/app/politique-de-confidentialite/page.tsx` - Privacy policy page
- `src/app/cookies/page.tsx` - Cookies page
- `src/app/conditions-generales-de-vente/page.tsx` - Terms and conditions page (its downloadable copy, `public/pdf/CGV.pdf`, is the page printed to PDF: regenerate it whenever the page changes, see [CGV PDF](#cgv-pdf))
- `src/app/layout.tsx` - Root layout: metadata, fonts, JSON-LD (Organization + WebSite), providers, `DefaultLayout`, Umami analytics
- `src/app/not-found.tsx` - Custom 404 page
- `src/app/sitemap.ts` - Dynamic sitemap generation
- `src/app/robots.ts` - robots.txt (disallows `/api/` and `/cdn-cgi/`, points to the sitemap)

The four legal pages share `LegalLayout` (`src/components/legal-layout.tsx`): breadcrumb, H1, lead, last update date, tabs between the pages, a sticky "Sur cette page" table of contents with scrollspy (`table-of-contents.tsx`, also used by the service pages for their H2 sections) and the identity card (`legal-identity-card.tsx`, mentions légales only). Its children are `LegalSection` elements (`legal-section.tsx`), one numbered card each, listed in the table of contents.

Dynamic routes (`projets/[slug]`, `technologies/[slug]`, `[slug]`) are pre-rendered at build time with `generateStaticParams()` and set `dynamicParams = false`, so an unknown slug gets the static 404 page instead of a server render. `/projets` reads `searchParams`, so it is rendered per request. Legacy WordPress URLs and old tags are redirected in `next.config.mjs`.

**Fonts & Analytics**:

- Fonts configured in `src/app/fonts.ts` via `next/font/google`: Lato (body, `--body-font`) and Montserrat (brand, `--brand-font`)
- Umami (self-hosted at `analytics.silarhi.fr`, cookieless, so no consent banner), loaded in `src/app/layout.tsx` with a `next/script` tag only when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set (Vercel project env var; leave it unset locally)

**Umami goals** (conversion events):

`src/utils/analytics.ts` holds the `track()` helper and a delegated click listener, registered by `<Analytics />` (`src/components/analytics.tsx`, mounted in the root layout with the Umami script) and classifying links by their href. Tracked elements are marked with our own attributes, the same convention on all the owner's sites: `data-analytics-event="<name>"` plus one `data-analytics-<prop>="<value>"` per property (e.g. `data-analytics-event="cta" data-analytics-location="header"`); the listener collects them and calls `track(name, data)`. Only `analytics.ts` knows about `window.umami`, so the markup never names the analytics tool. Never use Umami's `data-umami-event`: its click handler calls `preventDefault()` then sets `location.href`, which turns a `next/link` navigation into a full reload. Each event is a goal to create in Umami (Reports → Goals, type "Event"):

| Event            | Where it fires                                                                                                                                                                                                                 | Data                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `contact-form`   | Formspree answered 2xx to the contact form (`contact-form.tsx`, after `setSuccess(true)`)                                                                                                                                      | none (the form has no subject/need field)                                                                                |
| `contact-direct` | click on any `tel:` / `mailto:` link (contact page, footer, legal pages, contact form error)                                                                                                                                   | `channel`: `phone` / `email`                                                                                             |
| `cgv-download`   | click on `/pdf/CGV.pdf` (CGV page)                                                                                                                                                                                             | none                                                                                                                     |
| `project-view`   | click on a project link in `ProjectList` (`/projets`, `/technologies/[slug]`, the service pages `/[slug]`), `ProjectCard` (related projects) or the home page case studies (`WhatWeBuild`), marked with `data-analytics-event` | `slug`                                                                                                                   |
| `cta`            | click on a link with `data-analytics-event="cta"`                                                                                                                                                                              | `location`: `header`, `mobile-menu`, `home-hero`, `home-faq`, `service-hero`, `footer-banner`, `project`, `projects-cta` |

### Content Management (MDX)

Projects and content are stored as MDX files in the `content/` directory at the project root:

- **Projects**: `content/projects/[project-slug]/` directories with:
    - `index.mdx` - Main project overview with YAML frontmatter
    - `*.mdx` - Project iterations/versions (v1.mdx, v2.mdx, etc.)

    **Project frontmatter schema**:

    ```yaml
    title: string
    slug: string (kept equal to the directory name, which is what the code uses as the slug)
    date: string (YYYY-MM-DD, date of SILARHI's first commit on the client repository)
    endDate: string (optional, YYYY-MM-DD, end of an engagement that has ended: SILARHI's last commit or release; shown as a period on the page and the cards, and as a duration on the page, computed by `formatProjectDuration()`)
    excerpt: string
    client: string (slug reference)
    technologies: string[] (slug references)
    published: boolean
    scope: 'full_development' | 'feature_integration' | 'takeover_and_evolution' | 'maintenance_and_support'
    codeOwnership: 'from_scratch' | 'shared_codebase' | 'inherited_codebase'
    category: string
    name: string (optional, product/app name if applicable)
    url: string (optional, live site URL)
    engagement:
        type: 'project_based' | 'continuous_support' | 'consulting'
        description: string
        deliverables: string[]
    image: string (optional, path under public/, e.g. /images/projects/foo-hero.png)
    image_metadata: object (generated by `pnpm generate:image-metadata`, do not edit by hand)
    overview: string
    challenge: object (description, points[])
    solution: object (description, points[])
    ```

    The source of truth is the `projectFrontMatterSchema` valibot schema in `src/utils/project.ts` (the TypeScript types are inferred from it). Front matter is validated when the content is loaded, so a missing or mistyped field fails the build with the file and field names; drafts (`published: false`) are skipped before validation, as are projects with an unknown `client`.

    Iteration files (`v1.mdx`, …) have `title`, `date` (when that iteration's work landed: release tag or merge date) and `published` frontmatter and are listed oldest first; an iteration with `published: false` is skipped (a missing flag counts as published).

    When an engagement has ended, set `endDate` and say so in a closing sentence of `engagement.description` ("Mission terminée en juillet 2024.", "Projet archivé en octobre 2026."). There is no `duration` field: the page derives it from `date` and `endDate`, so an ongoing engagement shows none.

- **Clients**: `content/clients/*.mdx` with client metadata (optional `logo` + generated `logo_metadata`)
- **Technologies**: `content/technologies/*.mdx` with technology metadata (`name`, optional `name_aliases`, SEO fields, `reasons`)
- **Services**: `content/services/*.mdx`, one file per service page. Frontmatter: `title` (H1), `order`, `date`, `published`, `meta_title`, `meta_description`, `excerpt` (hero), `intro` (overview paragraph), `service_type` (schema.org), `projects` (case-study slugs; the page shows the 3 most recent, like the technology pages, so the MDX body does not list them again), `projects_title` (optional heading of that section, written for 3 projects, e.g. "Nos 3 dernières applications sur mesure"; the generic "Nos 3 derniers projets" otherwise), `projects_subtitle` (optional line above it), `category` (optional badge above the H1, also printed on the page's Open Graph image; "Service" otherwise), `packages` (`OPEN_SOURCE_PACKAGES` slugs, shown as cards linking to their documentation sites), `technologies` (slugs of the technology pages that link back to the service; the first one also sets the "Voir nos N projets X" link under the case studies, to the filtered `/projets`), `faq` (question/answer pairs, also emitted as FAQPage JSON-LD), `cta`. The MDX body holds the H2 sections.

Content processing pipeline:

- **gray-matter** parses YAML frontmatter
- **next-mdx-remote** (`next-mdx-remote/rsc`'s `MDXRemote`) renders MDX in `src/components/markdown.tsx`, which has a `full` variant (custom headings, lists, code, links, `MDXImage`) and an `inline` variant (no paragraphs/images)
- **Remark plugins**: `remark-gfm` (GitHub Flavored Markdown)
- **Rehype plugins** (`full` variant; the `inline` variant only runs the custom plugin):
    - `rehype-slug` - Adds IDs to headings
    - `rehype-autolink-headings` - Adds anchor links to headings
    - `rehype-unwrap-images` - Removes wrapper paragraphs around images
    - Custom `rehype-auto-link-technologies` (`src/lib/rehype-auto-link-technologies.ts`) - Links technology names and `name_aliases` to `/technologies/[slug]` (class `tech-link`); can be disabled with `autoLinkTechnologies={false}`
- `src/utils/content.ts` reads MDX files (`readMdxFile`, `readMdxDirectory`), validates their front matter against a valibot schema (`parseFrontMatter`) and caches each collection once per process (`lazy`); `src/utils/project.ts`, `technology.ts`, `client.ts` and `service.ts` each hold their collection's schema and getters

### Component Organization

```
src/components/
├── ui/               # Reusable UI components (badge, button, icons, section, etc.)
├── layouts/          # Page layouts (default.tsx: navbar + main + footer)
├── forms/            # Form components (form-field, input, input-icon, textarea, label, group, help)
├── *.tsx             # Feature-specific components (navbar, footer, project-list, etc.)
```

The context provider lives in `src/providers/` (`theme-provider.tsx` for next-themes) and is mounted in `src/app/layout.tsx`.

**Reusable UI Components** (`src/components/ui/`):

- `badge.tsx` / `badge-group.tsx` - Badge components for labels and tags
- `button.tsx` - Primary button component
- `fade-in-when-visible.tsx` - CSS scroll-driven fade-in (server component)
- `icons.tsx` - Centralized icon exports
- `lightbox.tsx` - Image lightbox component
- `learn-more.tsx` - Low-key "Pour en savoir plus : …" text link (home page links to the detail pages)
- `mdx-image.tsx` - Image component for MDX content (`MDXImage`)
- `mockup.tsx` - Device mockup (`LaptopMockup`)
- `pagination.tsx` - Server-side pagination component
- `project-scope-badge.tsx` - Specialized badge for project scope
- `callout.tsx` - Highlighted paragraph on a light primary background (home page key messages)
- `card-grid.tsx` - Wrapping row of cards (2 or 3 per row) that centers an incomplete last row, or a single card
- `section.tsx` / `section-header.tsx` / `section-title.tsx` - Section layout components; `SectionHeader` takes an `eyebrow` (badge above the title) and a `description` (line under it), the same on every page

**Feature Components** (`src/components/`):

- `navbar.tsx` / `footer.tsx` - Layout components; the navbar lists the service pages under a "Services" dropdown (`services-menu.tsx`), fed by `DefaultLayout` from `content/services/`; the footer is a server component, only `footer-frame.tsx` (client) reads the pathname to hide the contact banner on `/contact`
- `hero-section.tsx` - Hero section wrapper
- `project-list.tsx` - Project cards grid
- `project-card.tsx` - Compact project card, for the related projects of a project page (`getRelatedProjects()`)
- `service-card.tsx` - Service page card (technology pages)
- `projects-content.tsx` - Search result count, project list and pagination
- `projects-hero.tsx` - Projects page hero with search
- `projects-cta.tsx` - Projects call-to-action section
- `projects-list-async.tsx` - Async server component that applies filters and Fuse.js search, then paginates
- `project-filters.tsx` - Project filtering controls
- `search-form.tsx` / `search-input.tsx` - Debounced search box that writes the `search` query param
- `markdown.tsx` - MDX content renderer with custom components
- `contact-form.tsx` - Contact form with react-hook-form validation
- `json-ld.tsx` - JSON-LD structured data component
- `analytics.tsx` - Registers the Umami goal click listener (`src/utils/analytics.ts`)
- `theme-toggle.tsx` - Dark/light theme toggle

Components follow these patterns:

- Functional components with TypeScript interfaces for props
- Default exports preferred
- Tailwind CSS for styling with `cn()` utility (clsx + tailwind-merge) for class composition
- Client components explicitly marked with `'use client'` (e.g., forms, animations, search)
- Server components by default (leverage React Server Components)

### Form Handling

Forms use **react-hook-form** with a custom hook pattern:

- `useFormFieldProps<TFieldValues>()` hook (in `src/hooks/form.ts`) abstracts field state, validation, and error handling
- Generic `FormFieldProps<TFieldValues>` interface ensures type safety
- Parent form (e.g., `ContactForm`) manages state with `useForm()`, passes props to fields
- Field components (`Input`, `Textarea`) wrap `FormField` (`src/components/forms/form-field.tsx`), which calls the hook to extract validation state
- `FormFieldProps` lives in `src/types/forms.ts`
- Contact form submits to Formspree (external email service) with `fetch`

### Key Features

**Search Functionality**:

- Fuzzy search powered by **Fuse.js 7**
- Runs server-side in `src/components/projects-list-async.tsx`, after the query-param filters
- Searches project `title`, `name`, `overview`, client name and technology names (weighted)
- Debounced input (300 ms) with **use-debounce** in `src/components/search-form.tsx`
- URL-based search state (`?search=` query param) for shareable searches; filtered/searched listings are `noindex, follow`

**Animations**:

- CSS only, no animation library: nothing to download or hydrate for them
- `FadeInWhenVisible` (server component) fades its content in as it scrolls into view with a CSS scroll-driven animation (`.fade-in-on-scroll` in `globals.css`, `animation-timeline: view()`); `delay` staggers siblings. Browsers without scroll-driven animations and reduced-motion visitors get the content without the effect, never hidden. Below the fold only: above-the-fold content (heroes, the contact form, the 404 message) is rendered without it
- The lightbox animates with `animate-lightbox-*` theme tokens and stays mounted with `data-state="closed"` while it fades out
- Smooth scrolling enabled globally (see `src/app/layout.tsx`)

**Image Optimization**:

- Blur placeholders generated via `pnpm generate:image-metadata`
- Metadata stored in MDX frontmatter: `image_metadata` (`blur`, `width`, `height`) for project hero images, `logo_metadata` for client logos
- Used as `blurDataURL` placeholders for project images and client logos
- CI regenerates it and commits the result when `content/` or `public/images/` changes (see CI below)

### Utilities & Libraries

**Core Utilities** (`src/utils/`):

- `lib.ts` - `cn()` utility (clsx + tailwind-merge) for class composition
- `project.ts` - Project MDX parsing and retrieval functions
- `technology.ts` - Technology metadata handling
- `client.ts` - Client metadata handling
- `url.ts` - Base/canonical URL helpers (`NEXT_PUBLIC_SITE_URL`, then `VERCEL_URL`, then localhost) and project filter query params
- `open-source.ts` - The open-source packages (French descriptions, technology slugs). A package without documentation site yet has `docsSite: false`; once its site is published, add it to `packages.js` in github.com/silarhi/docs-kit (the English registry) and drop the flag
- `analytics.ts` - Umami `track()` helper and the link classifier behind the goal events

**Custom Rehype Plugins** (`src/lib/`):

- `rehype-auto-link-technologies.ts` - Auto-links technology mentions in content

**Structured Data** (`src/lib/schemas/`):

- Schema.org JSON-LD generators (`index.ts`: Organization, WebSite, WebPage, Breadcrumb, Services…; `project.ts`; `service.ts`; `technology.ts`; `open-source.ts`), rendered with the `JsonLd` component
- `COMPANY_INFO` (`index.ts`) is the single source of the company identity: legal form, share capital, RCS, SIRET, VAT number, manager, address, phone and email. The footer, the contact page and the legal pages (identity card, privacy policy, CGV) render it; never hard-code these values in a page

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

### Component Guidelines

- Keep components **stateless** when possible
- Use **props interfaces** for all components (export the interface)
- Each component in its own file under `src/components/`
- Export components as **default** unless there's a specific reason not to

### Icons

- Import icons from `@/components/ui/icons.tsx` instead of directly from `react-icons`
- The icons file provides a centralized, curated set of Lucide icons via `react-icons/lu`
- Available icons: `Download`, `Expand`, `Map`, `Clock`, `Phone`, `Person`, `Envelope`, `Check`, `ChevronDown`, `XMark`, `FilterIcon`, `ArrowLeft`, `ArrowRight`, `FileText`, `Calendar`, `Repeat`, `Code`, `Zap`, `Moon`, `SunMoon`, `Sun`, `House`, `Landmark`, `ShieldCheck`, `Cookie`
- Custom SVG icons: `MenuToggle`, `Spinner`, `Search`, `XCircle`, `ChevronLeft`, `ChevronRight`
- If you need a new icon, add it to `@/components/ui/icons.tsx` first, then import it
- Example:
    - ✅ Good: `import { Check, ArrowRight } from '@/components/ui/icons'`
    - ❌ Bad: `import { LuCheck } from 'react-icons/lu'`

### Styling

- Use **Tailwind CSS** utility classes exclusively
- Follow SILARHI design system: rounded corners, soft shadows, generous spacing
- Use the `cn()` utility from `@/utils/lib` for conditional class composition
- Use object syntax for conditional classes in `cn()`:
    - ✅ Good: `cn('base-classes', { 'conditional-class': condition })`
    - ❌ Bad: `className={\`base-classes ${condition ? 'conditional-class' : ''}\``
    - ❌ Bad: `className={condition ? 'class-a' : 'class-b'}`
- Don't use template literals or ternaries for dynamic className: use `cn()` with object syntax
- **Compute classes inline** - avoid storing className in intermediate constants before passing to `cn()`

### Accessibility & SEO

- Always use semantic HTML (`<button>`, `<nav>`, `<header>`, etc.)
- Include alt text for images
- Optimize metadata via Next.js `metadata` API in layout/page files
- Use `aria-*` attributes when relevant

## Adding New Features

### Adding a New Project

1. Create directory `content/projects/[project-slug]/`
2. Create `index.mdx` with required frontmatter fields:
    - `title`, `slug`, `date`, `excerpt`
    - `client` (slug reference to client in `content/clients/`)
    - `technologies` (array of slugs referencing `content/technologies/`)
    - `published` (boolean)
    - `scope`, `codeOwnership`, `category`, `engagement`
    - `overview`, `challenge`, `solution` (and usually `image`)
3. Optionally add iteration files (v1.mdx, v2.mdx) for multi-phase projects
4. Run `pnpm generate:image-metadata` if you added an image (CI also does it), then `pnpm lint-ci` (validates client/technology/image references)
5. Project automatically appears on `/projets` page if `published: true`
6. Use `pnpm dev` to preview changes locally (hot reload enabled)

### Adding a New Page

1. Create page in `src/app/[route]/page.tsx`
2. Define metadata using Next.js `metadata` export or `generateMetadata()`
3. Do not wrap the page in `DefaultLayout`: the root layout already applies it (navbar + footer) to every page
4. For dynamic routes, implement `generateStaticParams()` for static generation
5. **Update sitemap** (`src/app/sitemap.ts`):
    - For static pages: Add an entry to the array returned by `sitemap()` with appropriate priority and change frequency (legal pages come from `LEGAL_PAGE_UPDATES`)
    - For dynamic routes: Import utility function (e.g., `getAllTechnologies`), fetch data, and map to sitemap entries
    - Example priorities: homepage (1.0), main pages (0.8), detail pages (0.6-0.7), legal (0.3)

### Adding Form Fields

1. Define field in parent form component using `useForm<FormData>()`
2. Pass `register`, `getFieldState`, `formState` to field component
3. Field components go through `FormField`, which uses the `useFormFieldProps()` hook to extract state/validation
4. Ensure field has proper TypeScript types matching form data structure

## CI & Deployment

The site is deployed on **Vercel**, behind **Cloudflare**. GitHub Actions workflows (`.github/workflows/`, all on Node 26):

- `continuous-integration.yml` - On pull requests and pushes to `main`: `pnpm lint-ci` (Lint job) and `pnpm test` (Test job), plus a `CI passed` aggregate job
- `bundle-size.yml` - On pull requests to `main`: builds the base and PR branches, runs `size-limit` (`.size-limit.json`: 500 kB JS / 100 kB CSS gzipped) and posts a comparison comment
- `generate-image-metadata.yml` - On pushes to `main` and pull requests touching `content/**` or `public/images/**`: runs `pnpm generate:image-metadata` and commits changed MDX files back to the branch
- `validate-urls.yml` - Weekly (Mondays 09:00 UTC) and on manual dispatch: `pnpm validate:urls`

## Philosophy

Build with elegance, simplicity, and technical excellence. The SILARHI website is both a marketing showcase and a reflection of code quality. Prefer concise, readable code over clever tricks. Suggest reusable UI components instead of duplicating layout. Maintain a professional yet friendly tone in all content.
