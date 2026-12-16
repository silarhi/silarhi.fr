---
paths:
    - 'src/utils/analytics.ts'
    - 'src/components/analytics.tsx'
    - 'src/app/layout.tsx'
    - 'src/app/*slug*/page.tsx'
    - 'src/components/contact-form.tsx'
    - 'src/components/footer.tsx'
    - 'src/components/navbar.tsx'
    - 'src/components/open-source-packages.tsx'
    - 'src/components/project-card.tsx'
    - 'src/components/project-list.tsx'
    - 'src/components/projects-cta.tsx'
    - 'src/components/home/home-hero.tsx'
    - 'src/components/home/home-faq.tsx'
    - 'src/components/home/what-we-build.tsx'
---

# Analytics (Umami)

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
