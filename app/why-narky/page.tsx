import HomeButton from "../home-button";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarClock,
  FileHeart,
  ShieldCheck,
  Users,
} from "lucide-react";
import BrandLogo from "../brand-logo";

export const metadata: Metadata = {
  title: "Why Narky™",
  description:
    "Why Narky™. Pattern & Proof was created and how its mobile-friendly website supports people documenting repeated behavior in personal, parenting, and workplace settings.",
};

const support = [
  {
    icon: <FileHeart />,
    title: "Document without relying on memory alone",
    text: "Create factual, timestamped records of what happened, preserve context, and attach photos, screenshots, PDFs, Word documents, text files, or scanned records when lawful and safe.",
  },
  {
    icon: <BookOpenCheck />,
    title: "Understand repeated behavior",
    text: "Review timelines, behavior categories, pattern alerts, and educational strategies that can make repetition and escalation easier to recognize.",
  },
  {
    icon: <Users />,
    title: "Document parenting time",
    text: "Help mothers and fathers record exchanges, delays, missed or restricted time, schedule interference, who was present, and relevant effects on minor children.",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Document workplace patterns",
    text: "Record repeated intimidation, retaliation, blame-shifting, harassment, exclusion, shifting expectations, witnesses, and related communications.",
  },
  {
    icon: <CalendarClock />,
    title: "Prepare for professional review",
    text: "Organize dates, frequency, escalation, impact, people, and supporting material for attorneys, advocates, counselors, HR, unions, custody professionals, or other trusted reviewers.",
  },
  {
    icon: <ShieldCheck />,
    title: "Use privacy-aware tools",
    text: "Use the moving conceal heart, protected records, evidence-integrity tools, exports, and device-friendly access with safety and discretion in mind.",
  },
];

export default function WhyNarkyPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
      <header className="border-b border-white/10 bg-[#173f3a] px-4 py-4 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <a
            href="/"
            target="_top"
            className="rounded-xl bg-[#f4f1ec] px-3 py-1"
            aria-label="Narky home"
          >
            <BrandLogo className="w-40 sm:w-52" />
          </a>
          <div className="flex items-center gap-3">
            <a
              href="/about"
              target="_top"
              className="hidden text-sm font-semibold text-white/80 hover:text-white sm:inline"
            >
              Meet the Founder
            </a>
            <a
              href="/demo"
              target="_top"
              className="rounded-xl bg-[#d8b36a] px-4 py-2 text-sm font-bold text-[#173f3a]"
            >
              Open demo
            </a>
          </div>
        </div>
      </header>

      <section className="overflow-hidden bg-[#123d38] px-4 py-12 text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-[#f4f1ec] p-5 shadow-2xl sm:p-8">
            <BrandLogo className="w-full" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
              Why I created Narky
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
              Everyone deserves clarity, context, and a record of what they
              experienced.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/75">
              I created Narky™. Pattern &amp; Proof for people experiencing
              gaslighting, coercive control, emotional manipulation,
              parenting-time interference, workplace mistreatment, or other
              repeated behavior that may be difficult to recognize or explain
              one incident at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              The reason behind the record
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#173f3a] sm:text-5xl">
              Because patterns can be difficult to see while you are living
              through them.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-[#56645f]">
            <p>
              Controlling personal relationships, parenting conflict, and
              workplace mistreatment can create confusion, self-doubt, and
              information overload. Details may be minimized, denied, reframed,
              or forgotten under stress. Narky gives people a private,
              structured place to record observable facts and preserve
              supporting context over time.
            </p>
            <p>
              The purpose is not to label every disagreement or diagnose another
              person. It is to help a user document frequency, repetition,
              escalation, impact, and timelines—then approach personal decisions
              and professional conversations with a more organized account of
              what occurred.
            </p>
            <p>
              For parents, Narky can document exchanges, missed or restricted
              parenting time, schedule interference, who was present, and the
              impact on minor children. For employees, it can preserve repeated
              workplace conduct, related communications, witnesses, and
              measurable impact.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#e8f0ed] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
            How Narky can support you
          </p>
          <h2 className="mt-3 max-w-4xl font-serif text-3xl text-[#173f3a] sm:text-5xl">
            From an isolated moment to a clearer, fact-based record.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {support.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#173f3a]/10 bg-[#fffdf9] p-6 shadow-sm"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff7f8] text-[#b0445a] [&>svg]:h-6 [&>svg]:w-6">
                  {item.icon}
                </div>
                <h3 className="mt-5 font-serif text-2xl text-[#173f3a]">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-[#66716d]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#173f3a] p-7 text-white sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
              What Narky is
            </p>
            <h2 className="mt-3 font-serif text-3xl">
              A documentation and organization tool.
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-7 text-white/75">
              <li>A place to record observable events and exact language</li>
              <li>
                A timeline for reviewing frequency, repetition, escalation, and
                impact
              </li>
              <li>A parenting-time and household-impact record</li>
              <li>
                A record for repeated workplace behavior and related
                communications
              </li>
              <li>
                A way to prepare organized information for qualified
                professionals
              </li>
            </ul>
          </article>
          <article className="rounded-3xl border border-[#b0445a]/20 bg-[#fff7f8] p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              What Narky is not
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#173f3a]">
              A diagnosis, emergency service, or legal guarantee.
            </h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-7 text-[#62565a]">
              <li>
                Narky does not diagnose narcissistic personality disorder or any
                other condition
              </li>
              <li>
                It does not decide whether abuse or unlawful workplace conduct
                occurred
              </li>
              <li>
                It does not replace an advocate, counselor, HR professional,
                union representative, attorney, or emergency service
              </li>
              <li>
                It cannot guarantee that a record will be admitted or given a
                particular weight
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#b0445a] p-7 text-white sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#ffe4ea]">
              Notice it. Note it. Know the pattern.
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl">
              Begin with one clear, factual record.
            </h2>
            <p className="mt-3 max-w-2xl text-white/80">
              Explore the mobile-friendly website in demo mode before deciding
              whether an annual Narky membership fits your needs.
            </p>
          </div>
          <a
            href="/demo"
            target="_top"
            className="inline-flex min-h-12 shrink-0 items-center rounded-xl bg-white px-6 py-3 font-bold text-[#173f3a]"
          >
            Try the private demo <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      <footer className="border-t border-black/8 bg-[#fffdf9] px-4 py-8 text-sm text-[#66716d] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <BrandLogo className="w-44" />
          <div className="flex flex-wrap items-center justify-center gap-5">
            <HomeButton/>
            <a href="/why-narky" target="_top">
              Why Narky
            </a>
            <a href="/about" target="_top">
              Meet the Founder
            </a>
            <a href="/contact" target="_top">
              Contact &amp; Support
            </a>
            <a href="/partnerships" target="_top">
              Partnerships &amp; Media
            </a>
            <a href="/privacy" target="_top">
              Privacy
            </a>
            <a href="/terms" target="_top">
              Terms
            </a>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl border-t border-black/8 pt-5 text-center text-xs">
          © 2026 Narky<sup>™</sup>. Pattern &amp; Proof. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
