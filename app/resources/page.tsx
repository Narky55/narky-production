import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Mail,
  MessageCircleMore,
  School,
  Sparkles,
} from "lucide-react";
import BrandLogo from "../brand-logo";
import HomeButton from "../home-button";

export const metadata: Metadata = {
  title: "Resources & Support | Narky™. Pattern & Proof",
  description:
    "Explore student success coaching and personalized academic support resources for students and families.",
};

const studentSuccessServices = [
  {
    title: "Goal Setting & Accountability",
    text: "Create achievable goals, develop an action plan, and celebrate progress.",
    icon: <CalendarCheck />,
  },
  {
    title: "Academic Success Skills",
    text: "Strengthen organization, time management, and positive school habits.",
    icon: <ClipboardList />,
  },
  {
    title: "One-on-One College Planning",
    text: "Explore college options, organize application steps, and stay on track with deadlines.",
    icon: <GraduationCap />,
  },
  {
    title: "Financial Aid Guidance",
    text: "Better understand financial-aid resources, scholarship opportunities, and questions to ask.",
    icon: <Landmark />,
  },
  {
    title: "Confidence & Self-Advocacy",
    text: "Recognize strengths, communicate needs, and take ownership of academic success.",
    icon: <MessageCircleMore />,
  },
];

const services = [
  {
    title: "Parent Academic Consultations",
    text: "Understand report cards, academic expectations, curriculum, and learning standards.",
    icon: <BookOpenCheck />,
  },
  {
    title: "Elementary Math Support",
    text: "Get guidance on math concepts, problem-solving strategies, and ways to reinforce learning at home.",
    icon: <GraduationCap />,
  },
  {
    title: "Academic Progress Planning",
    text: "Develop practical next steps to address learning gaps and build academic confidence.",
    icon: <School />,
  },
  {
    title: "Parent Advocacy & School Partnership",
    text: "Prepare for parent-teacher conferences and learn how to communicate effectively about your child’s needs.",
    icon: <HeartHandshake />,
  },
  {
    title: "Learning Strategies for Home",
    text: "Explore routines and activities that help children strengthen foundational skills.",
    icon: <Brain />,
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
      <header className="bg-[#173f3a] px-4 py-5 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            href="/"
            target="_top"
            aria-label="Return to Narky home"
            className="rounded-xl bg-[#f4f1ec] px-3 py-1"
          >
            <BrandLogo className="w-40 sm:w-52" />
          </Link>
          <HomeButton />
        </div>
      </header>

      <section className="bg-[#173f3a] px-4 pb-14 pt-8 text-white sm:px-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
            Resources &amp; Support
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            Practical support for individuals, students, and families.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
            Explore support options designed to help people feel informed,
            prepared, and connected to the right kind of guidance.
          </p>

          <nav
            aria-label="Resource categories"
            className="mt-9 grid gap-4 sm:grid-cols-2"
          >
            <ResourceLink
              href="#student-success"
              icon={<Sparkles />}
              title="Student Success Coach"
              status="Available now"
            />
            <ResourceLink
              href="#academic-support"
              icon={<GraduationCap />}
              title="Academic Support"
              status="Meet the support partner"
            />
          </nav>
        </div>
      </section>

      <section
        id="student-success"
        className="scroll-mt-8 border-y border-[#173f3a]/10 bg-[#fffdf9] px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-8 lg:grid-cols-[.78fr_1.22fr]">
            <aside className="overflow-hidden rounded-3xl bg-[#6f1731] p-7 text-white shadow-lg sm:p-9">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d8b36a]/40 bg-white/10">
                <Image
                  src="/niah-redmond-student-success-coach.jpeg"
                  alt="Niah Redmond, Narky Student Success Coach"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-7 text-sm font-bold uppercase tracking-[.18em] text-[#f0cc80]">
                Student Success Coach
              </p>
              <h2 className="mt-2 font-serif text-4xl">Niah Redmond</h2>
              <p className="mt-3 inline-flex rounded-full border border-[#f0cc80]/45 bg-white/10 px-4 py-2 text-xs font-bold text-[#f0cc80]">
                Educational Specialist (Ed.S.) in School Counseling
              </p>
              <p className="mt-4 text-sm leading-7 text-white/75">
                Certified school counselor • 10 years in education •
                Personalized one-on-one coaching
              </p>
              <div className="mt-6 rounded-2xl border border-[#f0cc80]/45 bg-white/10 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#f0cc80]">
                  Personalized Support
                </p>
                <p className="mt-1 font-serif text-4xl">$25 per hour</p>
                <p className="mt-1 text-xs leading-5 text-white/70">
                  Dedicated one-on-one student coaching
                </p>
              </div>
            </aside>

            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
                Student Success Coaching
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#173f3a] sm:text-5xl">
                Seen. Heard. Supported. Empowered to succeed.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-[#53615c]">
                <p>
                  Every scholar deserves someone in their corner who sees
                  their potential and helps them take the next step. As a
                  certified school counselor with an Educational Specialist
                  (Ed.S.) degree in School Counseling and 10 years of
                  experience in education, Niah provides personalized,
                  one-on-one coaching to help students build confidence, reach
                  their goals, and prepare for what comes next.
                </p>
                <p>
                  Whether your scholar needs help staying organized, setting
                  academic goals, or navigating college planning, she offers
                  encouragement, practical strategies, and accountability
                  tailored to their needs.
                </p>
                <div className="rounded-3xl border border-[#173f3a]/10 bg-[#f4f1ec] p-6">
                  <p className="font-serif text-2xl text-[#173f3a]">
                    What sets this coaching apart?
                  </p>
                  <p className="mt-3">
                    School counselors play an important role while serving an
                    entire school community. Niah’s coaching complements that
                    support with dedicated one-on-one time and focused
                    attention. Your scholar has space to ask questions, talk
                    through challenges, and build a plan at their own pace,
                    with a consistent partner supporting their progress.
                  </p>
                  <p className="mt-4 font-bold text-[#6f1731]">
                    More time to connect. More space to be heard. More support
                    to move forward.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              How Niah Can Help
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#173f3a] sm:text-4xl">
              Practical guidance, encouragement, and accountability.
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studentSuccessServices.map((service) => (
                <article
                  key={service.title}
                  className="rounded-3xl border border-[#173f3a]/10 bg-white p-6 shadow-sm"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f8e7ec] text-[#8a2946] [&>svg]:h-6 [&>svg]:w-6">
                    {service.icon}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#173f3a]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5d6964]">
                    {service.text}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-[#173f3a] p-7 text-center text-white sm:p-10">
            <Mail className="mx-auto h-8 w-8 text-[#f0cc80]" />
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Connect with Niah
            </h2>
            <p className="mx-auto mt-3 max-w-2xl leading-7 text-white/80">
              Share your scholar’s grade level, goals, and the kind of support
              they need.
            </p>
            <div className="mx-auto mt-5 w-fit rounded-full border border-[#f0cc80]/45 bg-[#f0cc80] px-6 py-3 font-bold text-[#173f3a]">
              Personalized coaching: $25 per hour
            </div>
            <a
              href="mailto:NiahRedmond@gmail.com"
              className="mx-auto mt-4 block w-fit break-all text-sm font-semibold text-white underline decoration-white/40 underline-offset-4"
            >
              NiahRedmond@gmail.com
            </a>
            <a
              href="mailto:NiahRedmond@gmail.com?subject=Student%20Success%20Coaching%20Inquiry"
              className="mx-auto mt-7 flex min-h-12 w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#173f3a]"
            >
              Contact Niah <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="academic-support"
        className="scroll-mt-8 border-y border-[#173f3a]/10 bg-[#e8f0ed] px-4 py-12 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-8 lg:grid-cols-[.78fr_1.22fr]">
            <aside className="overflow-hidden rounded-3xl bg-[#173f3a] p-7 text-white shadow-lg sm:p-9">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d8b36a]/35 bg-[#f4f1ec]/8">
                <Image
                  src="/shameerah-mcqueen-academic-support.png"
                  alt="Shameerah McQueen, Narky Academic Support Partner"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-7 text-sm font-bold uppercase tracking-[.18em] text-[#d8b36a]">
                Academic Support Partner
              </p>
              <h2 className="mt-2 font-serif text-4xl">Shameerah McQueen</h2>
              <p className="mt-3 inline-flex rounded-full border border-[#d8b36a]/40 bg-white/10 px-4 py-2 text-xs font-bold leading-5 text-[#f0cc80]">
                Ed.S. • National Board Certified Teacher (NBPTS)
              </p>
              <p className="mt-4 text-sm leading-7 text-white/70">
                Elementary education • Mathematics education • Parent guidance
                • Academic progress planning
              </p>
              <div className="mt-6 rounded-2xl border border-[#d8b36a]/35 bg-white/10 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#d8b36a]">
                  Service Rate
                </p>
                <p className="mt-1 font-serif text-3xl">$50 per hour</p>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  Academic support and parent consultation sessions
                </p>
              </div>
            </aside>

            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
                Academic Support
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#173f3a] sm:text-5xl">
                Meet Your Academic Support Partner
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-[#53615c]">
                <p>
                  With over 18 years of experience in education, Shameerah
                  McQueen is a dedicated elementary educator with a strong
                  background in instructional coaching, mathematics education,
                  curriculum development, and student achievement. She holds a
                  Bachelor’s degree in Elementary Education, a Master’s degree
                  in Mathematics Education, and an Educational Specialist
                  (Ed.S.) degree in Supervision and Administration. She is also
                  a National Board Certified Teacher through the National Board
                  for Professional Teaching Standards (NBPTS).
                </p>
                <p>
                  Throughout her career in Charlotte-Mecklenburg Schools and
                  Atlanta Public Schools, she has supported students, teachers,
                  and families in building the skills, confidence, and
                  strategies needed for academic success.
                </p>
                <p>
                  Shameerah offers personalized academic student support and
                  parent guidance to help families better understand academic
                  expectations, navigate curriculum and learning standards,
                  strengthen foundational math skills, and identify practical
                  strategies to support learning at home.
                </p>
                <p>
                  Whether you are seeking guidance on your child’s academic
                  progress, help understanding elementary mathematics,
                  strategies to reinforce classroom learning, or support
                  navigating your child’s educational journey, she provides a
                  welcoming, collaborative, and solutions-focused experience.
                </p>
                <p>
                  Her goal is to empower both students and parents with the
                  knowledge, tools, and confidence to support meaningful
                  academic growth. When educators and families work together,
                  students are better positioned to thrive.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#b0445a]">
              Available Services
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#173f3a] sm:text-4xl">
              Personalized guidance with practical next steps.
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-3xl border border-[#173f3a]/10 bg-[#fffdf9] p-6 shadow-sm"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff0f3] text-[#b0445a] [&>svg]:h-6 [&>svg]:w-6">
                    {service.icon}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#173f3a]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5d6964]">
                    {service.text}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-[#b0445a] p-7 text-center text-white sm:p-10">
            <Mail className="mx-auto h-8 w-8 text-[#ffe1e7]" />
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Ask about academic support
            </h2>
            <p className="mx-auto mt-3 max-w-2xl leading-7 text-white/80">
              Share the student’s grade level and the type of support your
              family is seeking.
            </p>
            <p className="mt-3 font-bold text-[#ffe1e7]">
              Academic support sessions: $50 per hour
            </p>
            <a
              href="mailto:shameerahmcqueen@yahoo.com"
              className="mx-auto mt-3 block w-fit break-all text-sm font-semibold text-white underline decoration-white/40 underline-offset-4"
            >
              shameerahmcqueen@yahoo.com
            </a>
            <a
              href="mailto:shameerahmcqueen@yahoo.com?subject=Academic%20support%20inquiry"
              className="mx-auto mt-7 flex min-h-12 w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#173f3a]"
            >
              Contact Shameerah <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-8">
        <p className="mx-auto max-w-4xl text-center text-xs leading-6 text-[#68746f]">
          Narky provides resource connections and informational support. These
          services do not replace emergency assistance, legal advice, clinical
          care, or services from a licensed professional when those services
          are needed.
        </p>
      </section>

      <footer className="border-t border-black/8 bg-[#fffdf9] px-4 py-7 text-sm text-[#66716d] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5">
          <HomeButton />
          <Link href="/about" target="_top">Meet the Founder</Link>
          <Link href="/partnerships" target="_top">Partnerships &amp; Media</Link>
          <Link href="/contact" target="_top">Contact &amp; Support</Link>
          <Link href="/privacy" target="_top">Privacy</Link>
          <Link href="/terms" target="_top">Terms</Link>
        </div>
        <p className="mt-5 text-center text-xs">
          © 2026 Narky™. Pattern &amp; Proof. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

function ResourceLink({
  href,
  icon,
  title,
  status,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  status: string;
}) {
  return (
    <a
      href={href}
      className="group flex min-h-28 items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-5 transition hover:-translate-y-0.5 hover:bg-white/12"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#d8b36a] text-[#173f3a] [&>svg]:h-6 [&>svg]:w-6">
        {icon}
      </span>
      <span>
        <span className="block font-serif text-xl">{title}</span>
        <span className="mt-1 block text-xs font-bold uppercase tracking-[.12em] text-[#d8b36a]">
          {status}
        </span>
      </span>
      <ArrowRight className="ml-auto h-5 w-5 text-white/60 transition group-hover:translate-x-1" />
    </a>
  );
}

