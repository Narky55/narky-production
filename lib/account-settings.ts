import { env } from "@/lib/vercel-env";
import type { AccountSettings } from "./browser-data";
export async function readSettings(ownerId:string):Promise<AccountSettings & {revision:number}>{
 const row=await env.DB!.prepare("SELECT household_members_json, calendar_json, revision FROM account_settings WHERE owner_id = ?").bind(ownerId).first<{household_members_json:string;calendar_json:string;revision:number}>();
 return row?{householdMembers:JSON.parse(row.household_members_json),calendar:JSON.parse(row.calendar_json),revision:row.revision}:{householdMembers:[],calendar:{name:"My calendar",events:[]},revision:0};
}
