---
paths:
    - 'src/app/mentions-legales/**'
    - 'src/app/politique-de-confidentialite/**'
    - 'src/app/cookies/**'
    - 'src/app/conditions-generales-de-vente/**'
    - 'src/components/legal-*.tsx'
    - 'src/components/legacy-legal-anchor-redirect.tsx'
    - 'src/components/table-of-contents.tsx'
    - 'src/utils/legal-pages.ts'
    - 'src/lib/schemas/index.ts'
    - 'public/pdf/**'
---

# Legal pages

The four legal pages share `LegalLayout` (`src/components/legal-layout.tsx`): breadcrumb, H1, lead, last update date, tabs between the pages, a sticky "Sur cette page" table of contents with scrollspy (`table-of-contents.tsx`, also used by the service pages for their H2 sections) and the identity card (`legal-identity-card.tsx`, mentions légales only). Its children are `LegalSection` elements (`legal-section.tsx`), one numbered card each, listed in the table of contents.

## CGV PDF

`public/pdf/CGV.pdf` is the CGV page printed by Chrome: the site hides its navbar, footer, tabs and table of contents in print (`print:hidden`), flattens the legal section cards and sets A4 margins (`@page` in `globals.css`). After any change to the CGV page or to `COMPANY_INFO`, bump the page's date in `LEGAL_PAGE_UPDATES` (`src/utils/legal-pages.ts`, also its sitemap `lastmod`), then regenerate the file from a production build:

```bash
pnpm build && pnpm start -p 3123
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=public/pdf/CGV.pdf http://localhost:3123/conditions-generales-de-vente
```
