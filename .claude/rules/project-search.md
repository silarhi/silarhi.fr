---
paths:
    - 'src/app/projets/page.tsx'
    - 'src/components/projects-list-async.tsx'
    - 'src/components/projects-content.tsx'
    - 'src/components/project-filters.tsx'
    - 'src/components/search-form.tsx'
    - 'src/components/search-input.tsx'
    - 'src/utils/url.ts'
    - 'src/utils/url.test.ts'
---

# Search Functionality

- Fuzzy search powered by **Fuse.js 7**
- Runs server-side in `src/components/projects-list-async.tsx`, after the query-param filters
- Searches project `title`, `name`, `overview`, client name and technology names (weighted)
- Debounced input (300 ms) with **use-debounce** in `src/components/search-form.tsx`
- URL-based search state (`?search=` query param) for shareable searches; filtered/searched listings are `noindex, follow`
