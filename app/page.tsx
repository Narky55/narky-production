import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarClock, ChartNoAxesColumn, CheckCircle2, Download, FileCheck2, Heart, NotebookPen, ShieldCheck, Users } from "lucide-react";
import BrandLogo from "./brand-logo";

export const metadata: Metadata = {
  title: "Narky™. Pattern & Proof | Notice it. Note it. Know the pattern.",
  description: "Document experiences and recognize patterns of narcissistic abuse, coercive control, gaslighting, and other harmful behaviors. Keep your records organized with Narky.",
};

const features = [
  { icon: <NotebookPen />, title: "Incident journal", text: "Record what happened and save supporting files.", href: "/demo", cta: "Explore the journal", tone: "bg-[#fff0f3] text-[#b0445a]" },
  { icon: <BookOpen />, title: "Behavior Guide", text: "Understand categories and review suggested labels.", href: "/demo?section=behavior-guide", cta: "Explore the guide", tone: "bg-[#edf4f1] text-[#2d6e64]" },
  { icon: <ChartNoAxesColumn />, title: "Pattern tracking", text: "See repeated behaviors across your timeline.", href: "/demo?section=patterns", cta: "Explore patterns", tone: "bg-[#fff8e8] text-[#9a6b18]" },
  { icon: <CalendarClock />, title: "Parenting time", text: "Track visits, exchanges, delays, and missed time.", href: "/demo?section=parenting", cta: "Explore parenting tools", tone: "bg-[#fff8e8] text-[#9a6b18]" },
  { icon: <Download />, title: "Data & backups", text: "Back up records and control what you share.", href: "/data", cta: "Explore data tools", tone: "bg-[#edf4f1] text-[#2d6e64]" },
  { icon: <Heart />, title: "Quick conceal", text: "Switch the journal view to a daily planner.", href: "/demo?section=conceal", cta: "Preview conceal mode", tone: "bg-[#fff0f3] text-[#b0445a]" },
];
const extraTools = [
  {icon:<FileCheck2/>,label:"Evidence integrity",href:"/demo?section=evidence"},
  {icon:<Users/>,label:"Household members",href:"/demo?section=household"},
  {icon:<CheckCircle2/>,label:"The Receipts Checklist",href:"/demo?section=exit-plan"},
];

export default function LandingPage() {
  return <main className="min-h-screen bg-[#f4f1ec] text-[#202522]">
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#173f3a]/95 px-4 py-3 text-white backdrop-blur sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/" target="_top" aria-label="Narky home" className="shrink-0 rounded-xl bg-[#f4f1ec] px-2 py-1"><BrandLogo className="w-28 sm:w-40"/></Link>
        <nav aria-label="Main navigation" className="order-3 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm font-semibold lg:order-none lg:w-auto">
          <a href="#how" className="inline-flex min-h-11 items-center hover:text-[#d8b36a]">How it works</a>
          <a href="#features" className="inline-flex min-h-11 items-center hover:text-[#d8b36a]">Features</a>
          <a href="#pricing" className="inline-flex min-h-11 items-center hover:text-[#d8b36a]">Pricing</a>
          <Link href="/resources" target="_top" className="inline-flex min-h-11 items-center hover:text-[#d8b36a]">Resources &amp; Support</Link>
          <Link href="/partnerships" target="_top" className="inline-flex min-h-11 items-center hover:text-[#d8b36a]">Partnerships &amp; Media</Link>
        </nav>
        <a href="/demo" target="_top" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#d8b36a] px-4 py-2 text-sm font-bold text-[#173f3a] hover:bg-[#e4c781]">Try the demo <ArrowRight className="h-4 w-4"/></a>
      </div>
    </header>

    <section className="overflow-hidden bg-[#123d38] px-4 py-9 text-white sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#e6c986]">Narky. Pattern &amp; Proof</p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] sm:text-6xl">Notice it. Note it.<br/>Know the pattern.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/80 sm:text-lg">Document experiences and recognize patterns of <strong className="font-semibold text-[#f1d99c]">narcissistic abuse, coercive control, gaslighting, and other harmful behaviors.</strong> Keep your records organized—all in one place.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="/demo" target="_top" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#b0445a] px-6 py-3 font-bold text-white hover:bg-[#c65369]">Try the demo <ArrowRight className="h-5 w-5"/></a><Link href="/about" target="_top" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 font-semibold text-white hover:bg-white/10">Meet the Founder <ArrowRight className="h-4 w-4"/></Link></div>
          <p className="mt-3 flex items-center gap-2 text-sm text-white/65"><ShieldCheck className="h-4 w-4 shrink-0 text-[#d8b36a]"/>Explore before signing in.</p>
        </div>
        <img src="/og.png" alt="Narky. Pattern & Proof" className="mx-auto w-full max-w-md rounded-2xl border border-white/15 shadow-xl"/>
      </div>
    </section>

    <section id="purpose" className="scroll-mt-36 px-4 py-9 sm:px-8 sm:py-12">
      <div id="how" className="mx-auto max-w-6xl scroll-mt-36">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#b0445a]">How it works</p><h2 className="mt-2 font-serif text-3xl text-[#173f3a] sm:text-4xl">See the bigger picture.</h2><p className="mt-3 leading-7 text-[#56645f]">Turn scattered experiences into a clear timeline for yourself or a trusted professional.</p></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[{title:"Record",text:"Capture the facts and supporting files."},{title:"Review",text:"Explore your timeline and repeated behaviors."},{title:"Share",text:"Choose which records to share."}].map((step,i)=><article key={step.title} className="flex items-start gap-4 rounded-2xl border border-[#173f3a]/10 bg-[#fffdf9] p-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#173f3a] text-sm font-bold text-[#e6c986]">{i+1}</span><div><h3 className="font-serif text-xl text-[#173f3a]">{step.title}</h3><p className="mt-1 text-sm leading-6 text-[#66716d]">{step.text}</p></div></article>)}
        </div>
      </div>
    </section>

    <section id="features" className="scroll-mt-36 border-y border-[#173f3a]/8 bg-[#e8f0ed] px-4 py-9 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#b0445a]">Features</p><h2 className="mt-2 font-serif text-3xl text-[#173f3a] sm:text-4xl">Your records. All together.</h2></div><p className="text-sm text-[#66716d]">Choose a tool to explore.</p></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(feature=><a key={feature.title} href={feature.href} target="_top" className="group flex flex-col rounded-2xl border border-[#173f3a]/10 bg-[#fffdf9] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-center gap-3"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${feature.tone} [&>svg]:h-5 [&>svg]:w-5`}>{feature.icon}</span><h3 className="font-serif text-xl text-[#173f3a]">{feature.title}</h3></div><p className="mt-3 flex-1 text-sm leading-6 text-[#66716d]">{feature.text}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#b0445a]">{feature.cta}<ArrowRight className="h-4 w-4"/></span></a>)}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-[#173f3a]/12 pt-3"><span className="text-sm text-[#66716d]">Also included:</span>{extraTools.map(tool=><a key={tool.label} href={tool.href} target="_top" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#173f3a] underline-offset-4 hover:underline [&>svg]:h-4 [&>svg]:w-4">{tool.icon}{tool.label}<ArrowRight className="h-3 w-3"/></a>)}</div>
      </div>
    </section>

    <section id="pricing" className="scroll-mt-36 px-4 py-9 sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-2xl bg-[#173f3a] p-6 text-white sm:p-8 lg:grid-cols-[1fr_.8fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#e6c986]">Annual membership</p><h2 className="mt-3 font-serif text-4xl sm:text-5xl">$29.99 <span className="font-sans text-base text-white/75">for your first year</span></h2><p className="mt-3 text-sm leading-6 text-white/75">Limited-time launch offer: December 15, 2026-January 15, 2027.<br/>After the promotional first year, membership renews at the regular $49.99 yearly rate until canceled.</p></div>
        <div className="border-t border-white/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><p className="font-semibold">Includes all Narky tools.</p><p className="mt-2 text-sm text-white/75">Use your phone, tablet, or computer. No app download needed.</p><Link href="/signup?returnTo=%2Fapp" target="_top" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#b0445a] px-5 py-3 font-bold hover:bg-[#c65369]">Create membership <ArrowRight className="h-4 w-4"/></Link><a href="#features" className="ml-4 inline-flex min-h-11 items-center text-sm text-[#e6c986] underline underline-offset-4">See features</a></div>
      </div>
      <div className="mx-auto mt-7 flex max-w-6xl flex-wrap items-center justify-between gap-4"><h2 className="font-serif text-2xl text-[#173f3a]">Start with one entry.</h2><a href="/demo" target="_top" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#173f3a]/20 bg-[#fffdf9] px-5 py-3 text-sm font-bold text-[#173f3a] hover:bg-[#e8f0ed]">Try the demo <ArrowRight className="h-4 w-4"/></a></div>
    </section>

    <footer className="border-t border-black/8 bg-[#fffdf9] px-4 py-6 text-sm text-[#66716d] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><BrandLogo className="w-36"/><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-1">{[{label:"Why Narky",href:"/why-narky"},{label:"Meet the Founder",href:"/about"},{label:"Resources & Support",href:"/resources"},{label:"Partnerships & Media",href:"/partnerships"},{label:"Contact & Support",href:"/contact"},{label:"Privacy",href:"/privacy"},{label:"Terms",href:"/terms"}].map(link=><Link key={link.href} href={link.href} target="_top" className="inline-flex min-h-11 items-center hover:text-[#173f3a] hover:underline">{link.label}</Link>)}</nav></div>
      <div className="mx-auto mt-4 max-w-6xl border-t border-black/8 pt-4 text-xs leading-5"><p>Narky documents experiences. It does not diagnose people, provide legal advice, or guarantee court admissibility.</p><p className="mt-2">© 2026 Narky™. Pattern &amp; Proof. All rights reserved.</p></div>
    </footer>
  </main>;
}
