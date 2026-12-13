# Membership flow correction

The landing-page membership button now opens Narky's own account-creation page:

`/signup?returnTo=%2Fapp`

The intended live flow is:

1. Create a Narky account.
2. Confirm the email address and sign in.
3. Continue to `/app`.
4. Select the Stripe membership checkout button.
5. Stripe confirms payment by webhook and activates the membership.

The former `/signin-with-chatgpt` destination must not be used on the Vercel site.

## Required Vercel environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `STRIPE_PAYMENT_LINK_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_BILLING_MODE=live`

In Stripe, the Payment Link must redirect successful payments to
`https://thenarky.com/app?billing=success`. The Stripe webhook endpoint is
`https://thenarky.com/api/stripe/webhook`.
