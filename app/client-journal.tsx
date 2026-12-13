"use client";

import dynamic from "next/dynamic";

const JournalApp = dynamic(() => import("./journal-app"), {
  ssr: false,
  loading: () => (
    <main className="grid min-h-screen place-items-center bg-[#f4f1ec] text-[#173f3a]">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-pulse rounded-full bg-[#b0445a]" />
        <p className="mt-4 font-serif text-2xl">Opening Narky…</p>
      </div>
    </main>
  ),
});

export default function ClientJournal(props: {
  userName: string;
  signedIn: boolean;
  signInPath: string;
}) {
  return <JournalApp {...props} />;
}
