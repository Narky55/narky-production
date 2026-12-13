import HomeButton from "../home-button";
import AccountGreeting from '../account-greeting';
import Link from 'next/link';
import {getChatGPTUser,chatGPTSignInPath} from '../chatgpt-auth';
import BrowserDataControls from '../browser-data-controls';
import BillingControls from '../billing-controls';
import AccountTools from '../account-tools';
export const dynamic='force-dynamic';
export default async function DataPage(){const user=await getChatGPTUser();return <main className="min-h-screen bg-[#f4f1ec] px-4 py-8 text-[#202522]"><div className="mx-auto max-w-3xl"><HomeButton/><Link href={user?'/app':'/demo'} className="ml-6 text-sm font-semibold text-[#173f3a]">Journal</Link><AccountGreeting name={user?.displayName || ""} signedIn={Boolean(user)} className="mt-5"/><h1 className="mt-6 font-serif text-4xl">Data & backups</h1><p className="mt-3 text-sm">{user?`Signed in as ${user.email}. Your records and original-file downloads remain available without an active membership.`:'Browser tools work on this device. Sign in for account backups and transfers.'}</p><BrowserDataControls signedIn={Boolean(user)}/>{user?<><AccountTools/><BillingControls/></>:<Link href={chatGPTSignInPath('/data')} className="underline">Sign in for account tools</Link>}<p className="text-sm leading-6 text-[#66716d]">For records saved on the earlier demo domain, export in that browser first, then import the file here. Browser storage cannot transfer automatically between domains.</p></div></main>;}
