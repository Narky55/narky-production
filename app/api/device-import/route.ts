import { env } from "@/lib/vercel-env";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { deviceSchema,mergeSettings,referenceCount,settingsSchema } from "@/lib/browser-data";
import { readSettings } from "@/lib/account-settings";
async function importedId(owner:string,kind:string,id:string){const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${owner}\n${kind}\n${id}`));return "import-"+[...new Uint8Array(hash)].map(v=>v.toString(16).padStart(2,"0")).join("");}
export async function POST(request:Request){
 const user=await getChatGPTUser();if(!user)return Response.json({error:"Sign in required"},{status:401});
 try{
 const raw=await request.text();if(raw.length>5*1024*1024)return Response.json({error:"The import must be 5 MB or smaller."},{status:413});
 const parsed=deviceSchema.safeParse(JSON.parse(raw));if(!parsed.success)return Response.json({error:"This is not a valid Narky browser export. No records were imported."},{status:400});
 const data=parsed.data,now=Date.now(),current=await readSettings(user.userId),merged=mergeSettings(current,data);
 if(!settingsSchema.safeParse(merged).success)return Response.json({error:"Combined household or calendar data exceeds the account limit. Nothing was imported."},{status:400});
 // Keep settings writes separate and revision-checked so another device cannot silently be overwritten.
 if(data.householdMembers.length||data.calendar?.events.length){
 const saved=await env.DB!.prepare("INSERT INTO account_settings (owner_id, household_members_json, calendar_json, revision, updated_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(owner_id) DO UPDATE SET household_members_json=excluded.household_members_json, calendar_json=excluded.calendar_json, revision=account_settings.revision+1, updated_at=excluded.updated_at WHERE account_settings.revision = ?").bind(user.userId,JSON.stringify(merged.householdMembers),JSON.stringify(merged.calendar),now,current.revision).run();
 if(!saved.meta.changes)return Response.json({error:"Account settings changed during import. Retry; the browser copy is still available."},{status:409});
 }
 const statements:ReturnType<typeof env.DB.prepare>[]=[];
 for(const row of data.incidents){const id=await importedId(user.userId,"incident",row.id);const refs=row.attachments.length?"\n\nImported file references (original files must be uploaded again): "+row.attachments.map(f=>f.fileName).join(", "):"";
 statements.push(env.DB!.prepare("INSERT OR IGNORE INTO incidents (id, owner_id, title, occurred_at, behavior_type, severity, notes, impact, witnesses, jurisdiction, consent_confirmed, original_hash, captured_at, locked_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, '', ?, 0, ?)").bind(id,user.userId,row.title,Date.parse(row.occurredAt),row.behaviorType,row.severity,row.notes+refs,row.impact,row.witnesses,row.jurisdiction,now,now));}
 for(const row of data.parentingRecords){const id=await importedId(user.userId,"parenting",row.id);const refs=row.photos.length?"\n\nImported photo references (original files must be uploaded again): "+row.photos.map(f=>f.fileName).join(", "):"";
 statements.push(env.DB!.prepare("INSERT OR IGNORE INTO parenting_records (id, owner_id, child_name, scheduled_start, scheduled_end, actual_start, actual_end, exchange_location, status, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id,user.userId,row.childName,Date.parse(row.scheduledStart),Date.parse(row.scheduledEnd),row.actualStart?Date.parse(row.actualStart):null,row.actualEnd?Date.parse(row.actualEnd):null,row.exchangeLocation,row.status,row.notes+refs,now));}
 for(const key of data.documentsChecklist)statements.push(env.DB!.prepare("INSERT INTO exit_plan_checks (id, owner_id, item_key, completed, updated_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(owner_id,item_key) DO UPDATE SET completed=1, updated_at=excluded.updated_at").bind(await importedId(user.userId,"checklist",key),user.userId,key,now));
 let importedIncidents=0,importedParenting=0;
 // Bounded batches are retry-safe: deterministic IDs prevent duplicates, and no source data is deleted.
 for(let offset=0;offset<statements.length;offset+=50){const results=await env.DB!.batch(statements.slice(offset,offset+50));results.forEach((r,i)=>{const idx=offset+i;if(idx<data.incidents.length)importedIncidents+=r.meta.changes??0;else if(idx<data.incidents.length+data.parentingRecords.length)importedParenting+=r.meta.changes??0;});}
 await env.DB!.prepare("INSERT INTO audit_events (id, owner_id, incident_id, action, details_json, server_timestamp) VALUES (?, ?, NULL, 'BROWSER_DATA_IMPORTED', ?, ?)").bind(crypto.randomUUID(),user.userId,JSON.stringify({importedIncidents,importedParenting,fileReferences:referenceCount(data),format:data.format}),now).run();
 return Response.json({ok:true,importedIncidents,importedParenting,fileReferences:referenceCount(data),message:"Saved to your account. Existing records and the browser copy were kept. Imported browser entries retain their event dates and are not marked as locked originals."},{headers:{"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"Import could not finish. Keep the export and try again; existing records are kept and retries skip previously imported records."},{status:503});}
}
