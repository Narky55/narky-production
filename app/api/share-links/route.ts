import { and, eq } from "drizzle-orm";
import { incidents } from "@/db/schema";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { auditEvents, shareLinks } from "@/db/schema";
import { getActiveMemberUser } from "@/lib/billing";

export async function POST(request: Request) {
  const user = await getActiveMemberUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const body:any = await request.json().catch(()=>({}));
  const days = Math.min(30, Math.max(1, Number(body.days)||7)), token = randomToken(), tokenHash = await hash(token), now = new Date(), id = crypto.randomUUID();
  const db = getDb();
  const owned = await db.select({id:incidents.id}).from(incidents).where(eq(incidents.ownerId,user.userId));
  const available = new Set(owned.map(e=>e.id));
  if (!Array.isArray(body.incidentIds) || !body.incidentIds.length || body.incidentIds.length>500 || body.incidentIds.some((id:unknown)=>typeof id!=="string" || !available.has(id))) return NextResponse.json({error:"Select your records to share."},{status:400});
  const incidentIdsJson = JSON.stringify([...new Set(body.incidentIds)]);
  await db.insert(shareLinks).values({incidentIdsJson,id,ownerId:user.userId,tokenHash,label:String(body.label||"Professional review").slice(0,80),createdAt:now.getTime(),expiresAt:now.getTime()+days*86400000});
  await db.insert(auditEvents).values({id:crypto.randomUUID(),ownerId:user.userId,incidentId:null,action:"READ_ONLY_LINK_CREATED",detailsJson:JSON.stringify({shareId:id,expiresAt:new Date(now.getTime()+days*86400000).toISOString()}),serverTimestamp:now.getTime()});
  return NextResponse.json({url:new URL(`/share/${token}`,request.url).toString(),expiresAt:new Date(now.getTime()+days*86400000).toISOString()},{status:201});
}

function randomToken(){const bytes=crypto.getRandomValues(new Uint8Array(32));return btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");}
async function hash(value:string){const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");}

export async function GET(){const user=await getChatGPTUser();if(!user)return NextResponse.json({error:"Sign in required"},{status:401});const rows=await getDb().select().from(shareLinks).where(eq(shareLinks.ownerId,user.userId));return NextResponse.json(rows.map(({tokenHash,...row})=>({...row,incidentIds:JSON.parse(row.incidentIdsJson)})),{headers:{"Cache-Control":"no-store"}});}
export async function DELETE(request:Request){const user=await getChatGPTUser();if(!user)return NextResponse.json({error:"Sign in required"},{status:401});const body:any=await request.json().catch(()=>({}));if(typeof body.id!=="string")return NextResponse.json({error:"Link ID required"},{status:400});await getDb().update(shareLinks).set({revokedAt:Date.now()}).where(and(eq(shareLinks.id,body.id),eq(shareLinks.ownerId,user.userId)));return NextResponse.json({revoked:true});}
