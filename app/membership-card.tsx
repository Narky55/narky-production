import HomeButton from "./home-button";
import AccountGreeting from "./account-greeting";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import BrandLogo from "./brand-logo";
import type { ChatGPTUser } from "./chatgpt-auth";

export default function MembershipCard({
  user,
  checkoutUrl,
  billingMode,
  pending,
}: {
  user: ChatGPTUser;
  checkoutUrl: string | null;
  billingMode: "sandbox" | "live";
  pending: boolean;
}) {
  return (
    <main className="min-h-[100dvh] bg-[#f4f1ec] px-3 py-5 text-[#202522] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            target="_top"
            className="inline-block rounded-xl bg-white px-3 py-2 shadow-sm"
          >
            <BrandLogo className="w-40 sm:w-48" />
          </Link>
          <HomeButton/>
        </div>
        <AccountGreeting name={user.displayName} className="mt-5"/>
        <div className="mt-5 grid overflow-hidden rounded-[1.5rem] border border-black/10 bg-[#fffdf9] shadow-xl sm:mt-8 sm:rounded-[2rem] lg:grid-cols-[1.05fr_.95fr]">
          <section className="bg-[#173f3a] p-5 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[.17em] text-[#d8b36a]">
              Your private Narky account
            </p>
            <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">
              Document clearly. Keep the context. See the pattern.
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-white/70">
              Annual membership unlocks the
              protected journal, parenting-time records, evidence tools, pattern
              views, and exports.
            </p>
            <div className="mt-8 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
              {[
                "Timestamped incident records",
                "Photos, screenshots, and documents",
                "Parenting-time documentation",
                "Pattern charts and strategies",
                "Evidence-integrity audit trail",
                "Permanent export and deletion tools",
              ].map((item) => (
                <span key={item} className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#d8b36a]" />
                  {item}
                </span>
              ))}
            </div>
            <Link
              href="/demo"
              target="_top"
              className="mt-8 inline-flex items-center font-bold text-[#f1d999]"
            >
              Explore the demo first <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </section>
          <section className="p-5 sm:p-10">
            <div className="flex items-center gap-3 text-[#2d6e64]">
              <LockKeyhole className="h-6 w-6" />
              <span className="font-bold">Secure annual access</span>
            </div>
            <p className="mt-6 inline-flex rounded-full bg-[#b0445a] px-3 py-1.5 text-xs font-bold uppercase tracking-[.12em] text-white">
              Limited-time launch offer
            </p>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <span className="font-serif text-5xl text-[#173f3a] sm:text-6xl">
                $29.99
              </span>
              <span className="pb-2 font-semibold text-[#66716d]">
                first year
              </span>
              <span className="pb-2 text-sm font-semibold text-[#8a9691] line-through">
                $49.99
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#66716d]">
              Join from December 15, 2026, through January 15, 2027, for $29.99 for
              your first year. Membership renews at the regular $49.99 yearly rate until
              canceled. Manage renewal and payment details through Stripe.
            </p>
            {pending && (
              <div className="mt-5 rounded-2xl border border-[#d8b36a]/50 bg-[#fff8e8] p-4 text-sm leading-6 text-[#625633]">
                <strong>Checking membership.</strong> Returning from checkout does not confirm payment. Membership opens after Stripe confirms it. Refresh this page to check your access.
              </div>
            )}
            {checkoutUrl ? (
              <a
                href={checkoutUrl}
                target="_top"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#b0445a] px-6 py-3 font-bold text-white hover:bg-[#c65369]"
              >
                Claim launch membership with Stripe{" "}
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            ) : (
              <div className="mt-7 rounded-2xl border border-[#b0445a]/25 bg-[#fff7f8] p-4 text-sm leading-6 text-[#7d3343]">
                Checkout is being configured. Your demo remains available while
                billing setup is completed.
              </div>
            )}
            {billingMode === "sandbox" && (
              <p className="mt-4 rounded-xl bg-[#edf4f1] px-4 py-3 text-center text-xs font-semibold text-[#2d6e64]">
                TEST MODE — no real charge will be made.
              </p>
            )}
            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-[#7a837f]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
              Payment details are collected by Stripe and are not stored by
              Narky.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-black/8 pt-5 text-xs font-semibold text-[#66716d]">
              <Link href="/terms" target="_top">Terms</Link>
              <Link href="/privacy" target="_top">Privacy</Link>
              <Link href="/contact" target="_top">Billing support</Link>
              <Link href="/data" target="_top">Back up and transfer data</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
