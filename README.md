# Narky. Pattern & Proof(TM) - Vercel Production Package

This Vercel-native package uses Next.js 16, Supabase Auth/Postgres/private Storage, and Stripe subscriptions.

## Package status

Updated November 30, 2026 from the current live Narky site. This package includes:

- Mobile-friendly landing page, member website, demo, sign-in, account, privacy, terms, data, contact, founder, partnerships, Why Narky, and Resources & Support pages.
- Incident documentation, parenting-time records, household members, behavior guidance, pattern summaries, document checklist, evidence exports, account deletion, and discreet Quick Conceal access.
- Photo/screenshot, PDF, Word, text, and scanned-record uploads. Audio and video uploads are not included.
- Student Success Coach Niah Redmond, Ed.S. in School Counseling, with services, contact information, and $25/hour rate.
- Academic Support Partner Shameerah McQueen, Ed.S. and National Board Certified Teacher (NBPTS), with services, contact information, and $50/hour rate.
- Founder credentials: Master of Education (M.Ed.) and Certified Tier 1 Leadership.
- Social Work has been removed from Resources & Support.
- Launch membership promotion: $29.99 from December 15, 2026, through January 15, 2027, followed by the regular $49.99 yearly membership.

## Deploy in this order

1. Create a Supabase project.
2. Run `supabase/schema.sql` once in Supabase SQL Editor.
3. Confirm the `private-evidence` bucket is private.
4. Copy `.env.example` variable names and real values into Vercel Project Settings > Environment Variables.
5. Upload this folder's contents to a private GitHub repository. Keep `package.json` and `app/` at the repository root.
6. Import the repository into Vercel. Framework: Next.js. Root Directory: `./`.
7. Deploy and test on the generated `.vercel.app` URL.
8. Add the Vercel and later `https://thenarky.com/**` URLs to Supabase Auth URL Configuration.
9. Set the Stripe webhook endpoint to `https://YOUR-DOMAIN/api/stripe/webhook`.
10. Add `thenarky.com` and `www.thenarky.com` in Vercel, then copy Vercel's exact DNS records into GoDaddy without deleting email MX records.

For complete click-by-click instructions, use `GITHUB_TO_VERCEL_STEP_BY_STEP.md` or `DEPLOYMENT_GUIDE.pdf`.

## Local verification

```bash
npm ci
npm run build
npm run dev
```

Never commit `.env.local` or real secret values. The Supabase service-role key and Stripe secret key belong in Vercel only. Complete the production checklist before accepting sensitive records or payments.
