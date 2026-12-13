import { House } from "lucide-react";

export default function HomeButton({className=""}:{className?:string}) {
  return <a href="/" target="_top" aria-label="Return to home" title="Home" className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d8b36a]/35 bg-[#173f3a] text-[#d8b36a] hover:bg-[#23584f] hover:text-[#f1d99c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b36a] ${className}`}>
    <House className="h-6 w-6" aria-hidden="true"/>
  </a>;
}
