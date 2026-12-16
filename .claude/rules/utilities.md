---
paths:
    - 'src/utils/**'
    - 'src/lib/**'
    - 'src/components/json-ld.tsx'
---

# Utilities & Libraries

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
