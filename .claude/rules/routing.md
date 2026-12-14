---
paths:
    - 'src/app/**'
    - 'next.config.mjs'
---

# Routing (Next.js App Router)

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

Dynamic routes (`projets/[slug]`, `technologies/[slug]`, `[slug]`) are pre-rendered at build time with `generateStaticParams()` and set `dynamicParams = false`, so an unknown slug gets the static 404 page instead of a server render. `/projets` reads `searchParams`, so it is rendered per request. Legacy WordPress URLs and old tags are redirected in `next.config.mjs`.

The legal pages and their shared layout are in `legal-pages.md`.

## Adding a New Page

1. Create page in `src/app/[route]/page.tsx`
2. Define metadata using Next.js `metadata` export or `generateMetadata()`
3. Do not wrap the page in `DefaultLayout`: the root layout already applies it (navbar + footer) to every page
4. For dynamic routes, implement `generateStaticParams()` for static generation
5. **Update sitemap** (`src/app/sitemap.ts`):
    - For static pages: Add an entry to the array returned by `sitemap()` with appropriate priority and change frequency (legal pages come from `LEGAL_PAGE_UPDATES`)
    - For dynamic routes: Import utility function (e.g., `getAllTechnologies`), fetch data, and map to sitemap entries
    - Example priorities: homepage (1.0), main pages (0.8), detail pages (0.6-0.7), legal (0.3)
