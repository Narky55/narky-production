import HomeButton from "./home-button";
import Link from "next/link";
import BrandLogo from "./brand-logo";
export default function LegalShell({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 py-6 text-[#202522] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-3xl bg-[#173f3a] p-5 text-white sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" target="_top" className="inline-flex items-center rounded-xl bg-[#f4f1ec] px-3 py-1" aria-label="Return to Narky brand home"><BrandLogo className="w-52 sm:w-64" /></Link>
            <HomeButton/>
          </div>
          <p className="mt-7 text-sm font-semibold uppercase tracking-[.16em] text-[#d8b36a]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-white/65">
            Effective and last updated: {updated}
          </p>
        </header>
        <article className="legal-copy mt-6 rounded-3xl border border-black/8 bg-[#fffdf9] p-5 sm:p-9">
          {children}
        </article>
        <footer className="py-8 text-sm text-[#66716d]">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <HomeButton/>
            <Link href="/app" target="_top">Member website</Link>
            <Link href="/about" target="_top">About</Link>
            <Link href="/contact" target="_top">Contact &amp; Support</Link>
            <Link href="/partnerships" target="_top">Partnerships &amp; Media</Link>
            <Link href="/privacy" target="_top">Privacy Policy</Link>
            <Link href="/terms" target="_top">Terms & Conditions</Link>
          </div>
          <p className="mt-5 text-center text-xs">
            © 2026 Narky<sup>™</sup>. Pattern &amp; Proof. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
