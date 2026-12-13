import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  Handshake,
  Mail,
  MessageSquareQuote,
  Mic2,
  Presentation,
  Users,
} from "lucide-react";
import BrandLogo from "../brand-logo";
import HomeButton from "../home-button";

export const metadata: Metadata = {
  title: "Partnerships & Media | Narky™. Pattern & Proof",
  description:
    "Invite Narky founder Kamesha Gray for speaking engagements, panels, podcasts, collaborations, press, workshops, and mission-aligned partnerships.",
};

const opportunities = [
  {
    icon: <Mic2 />,
    title: "Speaking engagements",
    text: "Keynotes, fireside conversations, conferences, community events, employee groups, and virtual programs centered on voice, documentation, clarity, and building purpose from lived experience.",
  },
  {
    icon: <Presentation />,
    title: "Panels & workshops",
    text: "Founder conversations and practical sessions about recognizing repeated behavior, documenting observable facts, parenting-time records, workplace patterns, and using technology to organize personal experiences.",
  },
  {
    icon: <MessageSquareQuote />,
    title: "Podcasts & media",
    text: "Interviews, podcasts, articles, television, digital media, and founder profiles exploring the story behind Narky and the need for better documentation tools.",
  },
  {
    icon: <Handshake />,
    title: "Creative collaborations",
    text: "Social campaigns, educational content, events, creator collaborations, and other projects that align with Narky’s mission and audience.",
  },
  {
    icon: <Building2 />,
    title: "Professional partnerships",
    text: "Opportunities with advocates, counselors, mediators, attorneys, parenting professionals, HR leaders, employee-resource groups, and community organizations.",
  },
  {
    icon: <Users />,
    title: "Community impact",
    text: "Partnerships with nonprofits, support organizations, schools, family-serving programs, and initiatives helping people feel heard, informed, and better prepared.",
  },
];

export default function PartnershipsPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
      <header className="bg-[#173f3a] px-4 py-5 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            href="/"
            target="_top"
            aria-label="Return to Narky brand home"
            className="rounded-xl bg-[#f4f1ec] px-3 py-1"
          >
            <BrandLogo className="w-40 sm:w-52" />
          </Link>
          <HomeButton />
        </div>
      </header>

      <section className="bg-[#173f3a] px-4 pb-14 pt-7 text-white sm:px-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
              Partnerships &amp; Media
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
              Bring Narky—and the conversation behind it—to your audience.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/78">
              Book Narky founder and creator Kamesha Gray for speaking
              engagements, panels, podcasts, media interviews, workshops,
              collaborations, and mission-aligned partnerships.
            </p>
          </div>
          <aside className="rounded-3xl border border-[#d8b36a]/30 bg-white/7 p-6 sm:p-8">
            <BriefcaseBusiness className="h-8 w-8 text-[#d8b36a]" />
            <h2 className="mt-5 font-serif text-2xl">Start a conversation</h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Share your organization, opportunity, proposed date, audience,
              format, location or virtual platform, and available budget or
              honorarium.
            </p>
            <div className="mt-6 space-y-3">
              <EmailLink label="Speaking & partnerships" email="partnerships@thenarky.com" />
              <EmailLink label="Press & media" email="media@thenarky.com" />
            </div>
          </aside>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[.92fr_1.08fr]">
          <div className="overflow-hidden rounded-[2rem] border border-[#173f3a]/10 bg-[#173f3a] shadow-xl shadow-[#173f3a]/10">
            <Image
              src="/book-kamesha-gray-narky.png"
              alt="Book Kamesha Gray, Founder and CEO of Narky, for speaking engagements, panels, podcasts, and collaborations"
              width={1122}
              height={1402}
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              Book Kamesha Gray
            </p>
            <p className="mt-3 inline-flex max-w-full rounded-2xl border border-[#d8b36a]/45 bg-[#fff8e8] px-4 py-2 text-center text-sm font-bold leading-6 text-[#7d5b1c]">
              Founder &amp; CEO • Master of Education (M.Ed.) • Certified Tier 1 Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#173f3a] sm:text-5xl">
              A founder conversation built around voice, patterns, and proof.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#5d6964]">
              Invite Kamesha to speak with your organization or audience about
              recognizing repeated behavior, documenting observable
              experiences, parenting-time clarity, workplace patterns, and
              turning lived experience into purpose-driven innovation. Her
              Master of Education degree, Certified Tier 1 Leadership
              credential, and experience supporting students, families, and
              school communities bring an informed, people-centered
              perspective to each conversation.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:partnerships@thenarky.com?subject=Booking%20Kamesha%20Gray"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#b0445a] px-6 py-3 font-bold text-white transition hover:bg-[#96384c]"
              >
                Request a booking
              </a>
              <a
                href="mailto:media@thenarky.com?subject=Narky%20media%20inquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#173f3a]/20 bg-white px-6 py-3 font-bold text-[#173f3a] transition hover:bg-[#e8f0ed]"
              >
                Media inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#173f3a]/8 bg-[#fffdf9] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
            Ways to work together
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl text-[#173f3a] sm:text-5xl">
            Thoughtful partnerships that give important experiences more room to be heard.
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((item) => (
              <article key={item.title} className="rounded-3xl border border-[#173f3a]/10 bg-[#fffdf9] p-6 shadow-sm">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff0f3] text-[#b0445a] [&>svg]:h-6 [&>svg]:w-6">
                  {item.icon}
                </div>
                <h3 className="mt-5 font-serif text-2xl text-[#173f3a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5d6964]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e8f0ed] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">Suggested conversation areas</p>
            <h2 className="mt-3 font-serif text-3xl text-[#173f3a] sm:text-4xl">
              Topics grounded in the Narky mission and founder journey.
            </h2>
          </div>
          <ul className="grid gap-3 text-sm leading-6 text-[#4f5e59] sm:grid-cols-2">
            {[
              "Finding your voice when your reality has been questioned",
              "Why one incident can be dismissed—but a pattern tells a fuller story",
              "Turning lived experience into a purpose-driven business",
              "Documenting observable facts without diagnosing another person",
              "Parenting-time documentation and keeping children’s impact visible",
              "Recognizing repeated workplace behavior and preserving context",
              "Building technology with privacy, dignity, and user control in mind",
              "Founder storytelling, entrepreneurship, and creating tools you once needed",
            ].map((topic) => (
              <li key={topic} className="rounded-2xl border border-[#173f3a]/10 bg-white/70 p-4">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#b0445a] p-7 text-center text-white sm:p-10">
          <Mail className="mx-auto h-8 w-8 text-[#ffe1e7]" />
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Have something different in mind?</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-white/80">
            Narky welcomes thoughtful ideas that support awareness, education,
            community, responsible documentation, personal clarity, and
            mission-aligned innovation.
          </p>
          <a
            href="mailto:partnerships@thenarky.com?subject=Narky%20partnership%20inquiry"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-white px-6 py-3 font-bold text-[#173f3a]"
          >
            Propose a partnership
          </a>
        </div>
        <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-5 text-[#6b7672]">
          Speaking and educational content reflects the founder’s experience
          and Narky’s documentation mission. It is not legal advice, clinical
          care, diagnosis, or emergency support.
        </p>
      </section>

      <footer className="border-t border-black/8 bg-[#fffdf9] px-4 py-7 text-sm text-[#66716d] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5">
          <HomeButton />
          <Link href="/about" target="_top">Meet the Founder</Link>
          <Link href="/contact" target="_top">Contact &amp; Support</Link>
          <Link href="/privacy" target="_top">Privacy</Link>
          <Link href="/terms" target="_top">Terms</Link>
        </div>
        <p className="mt-5 text-center text-xs">© 2026 Narky™. Pattern &amp; Proof. All rights reserved.</p>
      </footer>
    </main>
  );
}

function EmailLink({ label, email }: { label: string; email: string }) {
  return (
    <a
      href={"mailto:" + email}
      className="block rounded-2xl border border-white/15 bg-white/8 p-4 hover:bg-white/12"
    >
      <span className="block text-xs font-bold uppercase tracking-[.12em] text-[#d8b36a]">{label}</span>
      <span className="mt-1 block break-all font-semibold text-white">{email}</span>
    </a>
  );
}
