---
paths:
    - 'src/components/**'
    - 'src/providers/**'
    - 'src/icons/**'
---

# Component Organization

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
- Tailwind CSS for styling with `cn()` utility (clsx + tailwind-merge) for class composition; client components and the modules they import use `clsx` instead (see `styling.md`)
- Client components explicitly marked with `'use client'` (e.g., forms, animations, search)
- Server components by default (leverage React Server Components)

## Component Guidelines

- Keep components **stateless** when possible
- Use **props interfaces** for all components (export the interface)
- Each component in its own file under `src/components/`
- Export components as **default** unless there's a specific reason not to

## Icons

- Import icons from `@/components/ui/icons.tsx` instead of directly from `react-icons`
- The icons file provides a centralized, curated set of Lucide icons via `react-icons/lu`
- Available icons: `Download`, `Expand`, `Map`, `Clock`, `Phone`, `Person`, `Envelope`, `Check`, `ChevronDown`, `XMark`, `FilterIcon`, `ArrowLeft`, `ArrowRight`, `FileText`, `Calendar`, `Repeat`, `Code`, `Zap`, `Moon`, `SunMoon`, `Sun`, `House`, `Landmark`, `ShieldCheck`, `Cookie`
- Custom SVG icons: `MenuToggle`, `Spinner`, `Search`, `XCircle`, `ChevronLeft`, `ChevronRight`
- If you need a new icon, add it to `@/components/ui/icons.tsx` first, then import it
- Example:
    - ✅ Good: `import { Check, ArrowRight } from '@/components/ui/icons'`
    - ❌ Bad: `import { LuCheck } from 'react-icons/lu'`
