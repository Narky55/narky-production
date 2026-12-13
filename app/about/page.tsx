import HomeButton from "../home-button";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpenCheck,
  BriefcaseBusiness,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import BrandLogo from "../brand-logo";

export const metadata: Metadata = {
  title: "About the Founder",
  description:
    "Meet Kamesha Gray, CEO and founder of Narky™. Pattern & Proof, and learn why the website was created.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
      <header className="bg-[#173f3a] px-4 py-5 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            target="_top"
            aria-label="Return to Narky brand home"
            className="rounded-xl bg-[#f4f1ec] px-3 py-1"
          >
            <BrandLogo className="w-40 sm:w-52" />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <HomeButton/>
            <Link
              href="/app"
              target="_top"
              className="whitespace-nowrap rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            >
              Open your account
            </Link>
          </div>
        </div>
      </header>

      <section className="px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[.95fr_1.05fr]">
          <figure className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-[#173f3a]/10 bg-[#173f3a] shadow-2xl">
            <img
                src="/kamesha-gray-founder-tan.png"
              alt="Kamesha Gray, Founder and CEO of Narky Pattern & Proof"
              className="h-auto w-full"
            />
          </figure>
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              Meet the founder
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#173f3a] sm:text-6xl">
              Kamesha Gray
            </h1>
            <p className="mt-3 inline-flex max-w-full rounded-2xl border border-[#d8b36a]/45 bg-[#fff8e8] px-4 py-2 text-center text-sm font-bold leading-6 text-[#7d5b1c]">
              Founder &amp; CEO • Master of Education (M.Ed.) • Certified Tier 1 Leadership
            </p>
            <p className="mt-3 font-serif text-2xl text-[#56645f]">
              Creating a record when your reality keeps being rewritten.
            </p>
            <div className="mt-7 space-y-5 text-base leading-8 text-[#53605b]">
              <p>
                Narky<sup>™</sup>. Pattern &amp; Proof grew from a deeply
                personal understanding of what it feels like when your
                experiences are minimized, your reality is questioned, and your
                voice becomes difficult to hear—even to yourself.
              </p>
              <p>
                I created Narky to give women like me a place to reclaim that
                voice. I wanted to build the kind of tool I once needed: a
                private space to document what happened, preserve the details,
                and recognize patterns that can be difficult to explain when
                each incident is viewed on its own. Sometimes clarity begins
                when you stop trying to prove your experience in the moment and
                simply start recording it.
              </p>
              <p>
                Although my personal experience helped inspire Narky, its
                purpose reaches further. The platform is designed to support
                anyone navigating repeated gaslighting, coercive control,
                parenting-time interference, workplace mistreatment, or other
                emotionally controlling behavior. My hope is that Narky helps
                people feel more informed, more validated, and better prepared
                to communicate their experiences to trusted advocates,
                counselors, HR professionals, attorneys, or other qualified
                professionals.
              </p>
              <p>
                My Master of Education degree, Certified Tier 1 Leadership
                credential, and professional background in supporting students,
                families, and school communities inform the way I approach
                Narky: with care, clarity, practical structure, and a
                commitment to helping people feel seen and better prepared to
                advocate for themselves.
              </p>
              <p>
                Narky does not diagnose people or define someone’s experience
                for them. It helps users preserve their own story—with dates,
                facts, context, and supporting records—so their voice is no
                longer lost inside someone else’s version of events.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#173f3a] px-4 py-12 text-white sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
            Why Narky exists
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl sm:text-5xl">
            Pattern recognition can replace confusion with clarity.
          </h2>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <ValueCard icon={<HeartHandshake />} title="Empower and validate">
              Create space for experiences that may have been minimized, denied,
              reframed, or blamed on the person experiencing them.
            </ValueCard>
            <ValueCard icon={<BookOpenCheck />} title="Document the pattern">
              Connect dates, repeated tactics, media, witnesses, escalation,
              consequences, and impact instead of relying on memory alone.
            </ValueCard>
            <ValueCard icon={<ShieldCheck />} title="Support informed action">
              Bring organized facts to conversations with an advocate,
              counselor, attorney, mediator, custody professional, or other
              trusted support.
            </ValueCard>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          <article className="rounded-3xl border border-[#b0445a]/20 bg-[#fff7f8] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#b0445a]">
              <Scale className="h-6 w-6" />
              <h2 className="font-serif text-2xl text-[#173f3a]">
                Legal and professional review
              </h2>
            </div>
            <p className="mt-4 leading-7 text-[#5d6060]">
              Narky helps users build dated, factual records showing repetition,
              frequency, escalation, context, supporting media, witnesses, and
              impact. Those records may help attorneys and other qualified
              professionals review clear, consistent, observable patterns over
              time.
            </p>
            <p className="mt-4 leading-7 text-[#5d6060]">
              The website preserves original records, timestamps, audit
              activity, and file fingerprints to help with organization and
              authentication. However, no service can guarantee that evidence
              will be admitted. Admissibility depends on applicable law,
              relevance, authenticity, how recordings were obtained, and the
              court’s rulings.
            </p>
          </article>
          <article className="rounded-3xl border border-[#d8b36a]/25 bg-[#fff8e8] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#9a6b18]">
              <BriefcaseBusiness className="h-6 w-6" />
              <h2 className="font-serif text-2xl text-[#173f3a]">
                Workplace documentation
              </h2>
            </div>
            <p className="mt-4 leading-7 text-[#625633]">
              Employees can document repeated intimidation, retaliation,
              blame-shifting, harassment, exclusion, shifting expectations, and
              related communications using dates, exact language, witnesses, and
              measurable impact.
            </p>
            <p className="mt-4 leading-7 text-[#625633]">
              A consistent chronology may help a user explain frequency and
              patterns to an attorney, HR professional, union representative,
              counselor, advocate, or another trusted reviewer. Employment and
              recording laws vary, so users should preserve information lawfully
              and seek qualified advice.
            </p>
          </article>
          <article className="rounded-3xl border border-[#2d6e64]/20 bg-[#edf4f1] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#2d6e64]">
              <Users className="h-6 w-6" />
              <h2 className="font-serif text-2xl text-[#173f3a]">
                Parenting time and children
              </h2>
            </div>
            <p className="mt-4 leading-7 text-[#52635e]">
              Narky also functions as a parenting-time log. Users can record
              scheduled and actual parenting time, exchanges, delays, missed
              visits, changes, photographs, communications, and factual
              observations involving minor children in the home.
            </p>
            <p className="mt-4 leading-7 text-[#52635e]">
              Household members can be connected to incident entries to document
              who was present and how repeated conduct affected the children.
              This can help organize a chronology for custody discussions,
              mediation, professional review, or court—while keeping the focus
              on observable facts rather than labels.
            </p>
          </article>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-8 sm:pb-16">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#fffdf9] p-6 text-center shadow-sm ring-1 ring-black/8 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
            An important distinction
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#173f3a]">
            Narky documents behavior. It does not diagnose a person.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-7 text-[#5d6964]">
            The website helps users record clear, consistent, observable
            patterns and their impact across personal, parenting, and workplace
            settings. It is not a clinical assessment, a substitute for
            professional safety planning, HR guidance, or legal advice. Users
            should work with qualified professionals when making decisions about
            safety, children, employment, or legal proceedings.
          </p>
          <Link
            href="/app"
            target="_top"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#173f3a] px-6 py-3 font-semibold text-white hover:bg-[#23584f]"
          >
            Explore Narky<sup>™</sup>. Pattern &amp; Proof
          </Link>
        </div>
      </section>

      <footer className="border-t border-black/8 px-4 py-8 text-sm text-[#66716d] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5">
          <HomeButton/>
          <Link href="/app" target="_top">Member website</Link>
          <Link href="/about" target="_top">About</Link>
          <Link href="/contact" target="_top">Contact &amp; Support</Link>
          <Link href="/partnerships" target="_top">Partnerships &amp; Media</Link>
          <Link href="/privacy" target="_top">Privacy Policy</Link>
          <Link href="/terms" target="_top">Terms &amp; Conditions</Link>
        </div>
        <p className="mt-5 text-center text-xs">
          © 2026 Narky<sup>™</sup>. Pattern &amp; Proof. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

function ValueCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl bg-white/8 p-5 ring-1 ring-white/10">
      <div className="text-[#d8b36a] [&>svg]:h-6 [&>svg]:w-6">{icon}</div>
      <h3 className="mt-4 font-serif text-xl">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/70">{children}</p>
    </article>
  );
}
