export default function BrandLogo({className="",markClassName="text-[#173f3a]"}:{className?:string;markClassName?:string}){
  return <span className={`relative inline-block leading-none ${className}`}>
    <img src="/narky-logo.png" alt="Narky™. Pattern & Proof" className="h-auto w-full"/>
    <span aria-hidden="true" className={`absolute -right-2 top-0 font-serif text-[10px] font-bold leading-none sm:text-xs ${markClassName}`}>™</span>
  </span>
}
