import HomeButton from "../home-button";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CircleDollarSign,
  KeyRound,
  LockKeyhole,
  Mail,
  MessageCircleQuestion,
  Handshake,
  Phone,
  TriangleAlert,
} from "lucide-react";
import BrandLogo from "../brand-logo";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Get help with your Narky™ account, billing, privacy, or technical questions.",
};

const contactEmail = "hello@thenarky.com";
const supportEmail = "support@thenarky.com";
const billingEmail = "billing@thenarky.com";
const privacyEmail = "privacy@thenarky.com";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 py-6 text-[#202522] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="rounded-3xl bg-[#173f3a] p-5 text-white sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              target="_top"
              className="inline-flex items-center rounded-xl bg-[#f4f1ec] px-3 py-1"
              aria-label="Return to Narky brand home"
            >
              <BrandLogo className="w-52 sm:w-64" />
            </Link>
            <HomeButton/>
          </div>
          <p className="mt-7 text-sm font-semibold uppercase tracking-[.16em] text-[#d8b36a]">
            Contact &amp; Support
          </p>
          <h1 className="mt-2 max-w-2xl font-serif text-3xl sm:text-5xl">
            How can we help?
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">
            Choose the topic that best matches your question. Please do not send
            private journal entries, recordings, children’s information,
            passwords, or payment-card numbers by email.
          </p>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <SupportCard
            icon={<KeyRound />}
            title="Account access"
            subject="Narky account access support"
            email={supportEmail}
          >
            Help with sign-in, account access, or using protected records.
          </SupportCard>
          <SupportCard
            icon={<CircleDollarSign />}
            title="Billing & cancellation"
            subject="Narky billing or cancellation request"
            email={billingEmail}
          >
            Questions about the $29.99 December 15-January 15 launch offer, the $49.99
            annual renewal rate, cancellation, or a charge.
          </SupportCard>
          <SupportCard
            icon={<LockKeyhole />}
            title="Privacy & data request"
            subject="Narky privacy or data request"
            email={privacyEmail}
          >
            Request available access, correction, export, or deletion
            assistance.
          </SupportCard>
          <SupportCard
            icon={<MessageCircleQuestion />}
            title="Technical support"
            subject="Narky technical support"
            email={supportEmail}
          >
            Report a page, upload, conceal button, or other feature that is not
            working.
          </SupportCard>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <EmailCard label="General contact" email={contactEmail} />
          <EmailCard label="Customer support" email={supportEmail} />
          <EmailCard label="Billing" email={billingEmail} />
        </section>

        <section className="mt-6 rounded-3xl border border-black/8 bg-[#fffdf9] p-5 sm:p-8">
          <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-serif text-2xl text-[#173f3a]">
                Customer support
              </h2>
              <p className="mt-2 max-w-2xl leading-7 text-[#5d6964]">
                For the fastest help, include the email connected to your
                account, the type of device and browser you use, and a short
                description of what happened. Remove sensitive journal
                information from screenshots.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={
                  "mailto:" +
                  supportEmail +
                  "?subject=Narky%20customer%20support"
                }
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#b0445a] px-5 py-3 font-semibold text-white hover:bg-[#96394c]"
              >
                <Mail className="mr-2 h-5 w-5" />
                Email support
              </a>
              <a
                href="tel:+18177269578"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#173f3a]/20 bg-white px-5 py-3 font-semibold text-[#173f3a]"
              >
                <Phone className="mr-2 h-5 w-5" />
                817-726-9578
              </a>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-[#173f3a] p-6 text-white sm:p-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-[#d8b36a]">
                <Handshake className="h-5 w-5" />
                <p className="text-sm font-bold uppercase tracking-[.15em]">Partnerships &amp; Media</p>
              </div>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl">Invite Narky into the conversation.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                Connect with founder Kamesha Gray about speaking engagements,
                podcasts, panels, collaborations, press, workshops, and
                mission-aligned partnerships.
              </p>
            </div>
            <Link
              href="/partnerships"
              target="_top"
              className="inline-flex min-h-12 shrink-0 items-center rounded-xl bg-[#d8b36a] px-5 py-3 font-bold text-[#173f3a] hover:bg-[#e4c781]"
            >
              Explore partnerships
            </Link>
          </div>
        </section>

        <aside className="mt-6 rounded-2xl border border-[#b0445a]/20 bg-[#fff7f8] p-5">
          <div className="flex items-start gap-3">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#b0445a]" />
            <div>
              <h2 className="font-semibold text-[#6e2635]">
                Narky is not an emergency service
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#6f5a5e]">
                If you or a child may be in immediate danger, contact 911 or
                your local emergency service. For confidential U.S.
                domestic-violence support, contact the National Domestic
                Violence Hotline at{" "}
                <a className="font-semibold underline" href="tel:+18007997233">
                  800-799-SAFE (7233)
                </a>{" "}
                or text START to 88788.
              </p>
            </div>
          </div>
        </aside>

        <footer className="py-8 text-sm text-[#66716d]">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <HomeButton/>
            <Link href="/app" target="_top">Member website</Link>
            <Link href="/about" target="_top">About</Link>
            <Link href="/partnerships" target="_top">Partnerships &amp; Media</Link>
            <Link href="/privacy" target="_top">Privacy Policy</Link>
            <Link href="/terms" target="_top">Terms &amp; Conditions</Link>
          </div>
          <p className="mt-5 text-center text-xs">
            © 2026 Narky<sup>™</sup>. Pattern &amp; Proof. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}

function SupportCard({
  icon,
  title,
  subject,
  email,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subject: string;
  email: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5 sm:p-6">
      <div className="text-[#b0445a] [&>svg]:h-6 [&>svg]:w-6">{icon}</div>
      <h2 className="mt-4 font-serif text-xl text-[#173f3a]">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-[#5d6964]">
        {children}
      </p>
      <a
        href={
          "mailto:" + email + "?subject=" + encodeURIComponent(subject)
        }
        className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[#173f3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#23584f]"
      >
        Contact support
      </a>
    </article>
  );
}

function EmailCard({ label, email }: { label: string; email: string }) {
  return (
    <article className="rounded-2xl border border-[#173f3a]/10 bg-[#fffdf9] p-5">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-[#b0445a]">{label}</p>
      <a
        href={"mailto:" + email}
        className="mt-2 inline-block break-all font-semibold text-[#173f3a] underline decoration-[#d8b36a] decoration-2 underline-offset-4"
      >
        {email}
      </a>
    </article>
  );
}
