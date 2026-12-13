import { env } from "@/lib/vercel-env";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { settingsUpdateSchema } from "@/lib/browser-data";
import { readSettings } from "@/lib/account-settings";
export async function GET(){const user=await getChatGPTUser();if(!user)return Response.json({error:"Sign in required"},{status:401});try{return Response.json(await readSettings(user.userId),{headers:{"Cache-Control":"private, no-store"}});}catch{return Response.json({error:"Account storage is unavailable. Please try again."},{status:503});}}
export async function PUT(request:Request){const user=await getChatGPTUser();if(!user)return Response.json({error:"Sign in required"},{status:401});try{
 const body=await request.json();const parsed=settingsUpdateSchema.safeParse(body);if(!parsed.success)return Response.json({error:"Invalid account settings"},{status:400});
 const current=await readSettings(user.userId);if(current.revision!==parsed.data.revision)return Response.json({error:"These settings changed on another device. Reload and try again."},{status:409});
 const members=parsed.data.householdMembers??current.householdMembers,calendar=parsed.data.calendar??current.calendar;
 const result=await env.DB!.prepare("INSERT INTO account_settings (owner_id, household_members_json, calendar_json, revision, updated_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(owner_id) DO UPDATE SET household_members_json=excluded.household_members_json, calendar_json=excluded.calendar_json, revision=account_settings.revision+1, updated_at=excluded.updated_at WHERE account_settings.revision = ?").bind(user.userId,JSON.stringify(members),JSON.stringify(calendar),Date.now(),parsed.data.revision).run();
 if(!result.meta.changes)return Response.json({error:"These settings changed on another device. Reload and try again."},{status:409});
 return Response.json({householdMembers:members,calendar,revision:current.revision+1},{headers:{"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"Could not save your settings. Your browser copy has been kept."},{status:503});}}
