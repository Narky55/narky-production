export default function AccountGreeting({name,signedIn=true,className=""}:{name:string;signedIn?:boolean;className?:string}) {
  if (!signedIn) return null;
  return <section aria-label="Signed-in account" className={`rounded-xl border border-[#173f3a]/15 bg-[#edf4f1] px-4 py-3 text-[#173f3a] ${className}`}>
    <p className="break-words font-serif text-xl sm:text-2xl">Hello, <span className="font-semibold">{name}</span>!</p>
    <p className="mt-1 text-sm text-[#52635e]">You’re signed in to your personal Narky account.</p>
  </section>;
}
