---
paths:
    - '.github/workflows/**'
    - '.size-limit.json'
---

# CI workflows

The site is deployed on **Vercel**, behind **Cloudflare**. GitHub Actions workflows (`.github/workflows/`, all on Node 26):

- `continuous-integration.yml` - On pull requests and pushes to `main`: `pnpm lint-ci` (Lint job) and `pnpm test` (Test job), plus a `CI passed` aggregate job
- `bundle-size.yml` - On pull requests to `main`: builds the base and PR branches, runs `size-limit` (`.size-limit.json`: 500 kB JS / 100 kB CSS gzipped) and posts a comparison comment
- `generate-image-metadata.yml` - On pushes to `main` and pull requests touching `content/**` or `public/images/**`: runs `pnpm generate:image-metadata` and commits changed MDX files back to the branch
- `validate-urls.yml` - Weekly (Mondays 09:00 UTC) and on manual dispatch: `pnpm validate:urls`
