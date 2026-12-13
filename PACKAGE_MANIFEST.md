# Narky Vercel Source Package Manifest

Package date: November 30, 2026

Architecture:

- Next.js 16 App Router
- Native Vercel deployment configuration
- Supabase authentication, Postgres database, and private evidence storage
- Stripe Checkout, billing portal, subscription status, and webhook routes

Key setup files:

- `README.md` — deployment order and verification steps
- `DEPLOYMENT_GUIDE.pdf` — consolidated deployment guide
- `GITHUB_TO_VERCEL_STEP_BY_STEP.md` — GitHub, Supabase, Stripe, domain, and Vercel setup steps
- `.env.example` — required environment variable names only
- `supabase/schema.sql` — database and private-storage setup
- `vercel.json` — native Vercel build configuration
- `package.json` and `package-lock.json` — reproducible Node installation and build

Verification target:

```bash
npm ci
npm run build
```

Upload the contents of `Narky_Vercel_Ready_Source` to the root of a private GitHub repository. Do not upload the outer ZIP as the repository contents, and never commit real keys or `.env.local`.
