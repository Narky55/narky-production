import type { Metadata, Viewport } from "next";
import "./globals.css";
import CookieConsent from "./cookie-consent";

export const metadata: Metadata = {
  metadataBase:new URL("https://thenarky.com"),
  title:{default:"Narky™. Pattern & Proof",template:"%s | Narky™. Pattern & Proof"},
  applicationName:"Narky™. Pattern & Proof",
  description:"Notice it. Note it. Know the pattern. A private record for incidents, evidence, parenting time, and observable patterns.",
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"},
  openGraph:{type:"website",siteName:"Narky™. Pattern & Proof",title:"Narky™. Pattern & Proof",description:"Notice it. Note it. Know the pattern.",images:[{url:"/og.png",width:1730,height:909,alt:"Narky™. Pattern & Proof — Notice it. Note it. Know the pattern."}]},
  twitter:{card:"summary_large_image",title:"Narky™. Pattern & Proof",description:"Notice it. Note it. Know the pattern.",images:["/og.png"]},
  appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"Narky"},
  formatDetection:{telephone:false,email:false,address:false},
};

export const viewport: Viewport = {
  width:"device-width",
  initialScale:1,
  maximumScale:5,
  viewportFit:"cover",
  themeColor:"#173f3a",
  colorScheme:"light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"><body>{children}<CookieConsent/></body></html>
  );
}
