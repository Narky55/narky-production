# Narky GitHub-to-Vercel Deployment Guide

This folder is the project root. Upload the contents of this folder to a private GitHub repository, then import that repository into Vercel.

## What is already converted

- Native Next.js application for Vercel
- Supabase authentication, PostgreSQL database, and private file storage
- Stripe checkout, membership status, customer billing portal, and webhook route
- Vercel configuration in `vercel.json`
- Database schema in `supabase/schema.sql`
- Environment-variable template in `.env.example`
- Current Narky pages, branding, features, rates, profiles, and launch pricing

## 1. Create the GitHub repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Name it `narky-website`.
4. Set it to **Private**.
5. Do not add a README, `.gitignore`, or license because those files are already included.
6. Create the repository.
7. Upload every file and folder inside `Narky_Vercel_Ready_Source` to the repository root. The `app` folder must appear directly at the root—not inside a second wrapper folder.

## 2. Create and configure Supabase

1. Create a Supabase project.
2. Open the Supabase SQL Editor.
3. Copy and run the full contents of `supabase/schema.sql`.
4. In **Storage**, create a private bucket named `private-evidence`.
5. In **Authentication**, enable Email authentication.
6. Add the Vercel production URL and `https://thenarky.com` to the allowed redirect URLs.
7. Collect the project URL, publishable/anon key, service-role key, and transaction-pooler database connection string.

The service-role key is private. Never place it in a browser-facing variable, GitHub file, or public message.

## 3. Import the repository into Vercel

1. Sign in to Vercel.
2. Select **Add New → Project**.
3. Connect GitHub and select the private `narky-website` repository.
4. Vercel should detect **Next.js** automatically.
5. Leave the root directory as `./`.
6. The install command is `npm ci` and the build command is `npm run build`.

## 4. Add Vercel environment variables

Use `.env.example` as the checklist. Add these under **Project Settings → Environment Variables**:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `SUPABASE_STORAGE_BUCKET` with value `private-evidence`
- `STRIPE_PAYMENT_LINK_URL`
- `STRIPE_BILLING_MODE` with `sandbox` during testing and `live` at launch
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_SITE_URL`

Apply each variable to Production, Preview, and Development unless you intentionally use separate test projects.

## 5. Configure Stripe

1. Create or confirm the annual Narky membership product and recurring price.
2. Create a Stripe Payment Link and add it as `STRIPE_PAYMENT_LINK_URL`.
3. Create a webhook endpoint pointing to `https://YOUR-VERCEL-DOMAIN/api/stripe/webhook`.
4. Subscribe the endpoint to the checkout, subscription, and invoice events required by the membership flow.
5. Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET`.
6. Complete checkout and cancellation tests in Stripe test mode before switching to live keys.

## 6. Deploy and test

1. Select **Deploy** in Vercel.
2. Open the generated `vercel.app` URL.
3. Test account creation, sign-in, sign-out, incident records, parenting-time records, household members, supported uploads, pattern charts, Behavior Guide links, Quick Conceal, exports, deletion, Stripe checkout, billing portal, and all navigation/footer links.
4. Confirm that one account cannot access another account's records or files.
5. Check mobile layouts on iPhone and Android screen sizes.

## 7. Connect thenarky.com

1. In Vercel, open **Project Settings → Domains**.
2. Add `thenarky.com` and `www.thenarky.com`.
3. Enter the exact DNS records Vercel displays in GoDaddy DNS.
4. Remove only DNS records that directly conflict with the Vercel records.
5. Wait for Vercel to show both domains as valid.
6. Set the preferred domain and redirect the other version to it.
7. Change `NEXT_PUBLIC_SITE_URL` to `https://thenarky.com` and redeploy.
8. Update the Supabase redirect URLs and Stripe webhook/return URLs to use the final domain.

## Final launch checks

- Keep the GitHub repository private.
- Do not commit `.env.local` or real secret keys.
- Confirm Supabase backups and recovery settings.
- Confirm Stripe is in live mode only when ready to charge customers.
- Confirm Privacy, Terms, cancellation, export, and permanent-deletion tools work.
- Retain a copy of this ZIP as the migration snapshot.

The current promotion shown in this package is $29.99 from December 15, 2026, through January 15, 2027. The regular annual membership is $49.99 afterward.
