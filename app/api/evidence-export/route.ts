import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attachments, auditEvents, incidents } from "@/db/schema";
import { getChatGPTUser as getActiveMemberUser } from "@/app/chatgpt-auth";

export async function GET() {
  const user = await getActiveMemberUser();
  if (!user) return Response.json({ error:"Sign in required" },{status:401});
  const db=getDb(), [events,media,audit]=await Promise.all([
    db.select().from(incidents).where(eq(incidents.ownerId,user.userId)).orderBy(desc(incidents.occurredAt)),
    db.select().from(attachments).where(eq(attachments.ownerId,user.userId)),
    db.select().from(auditEvents).where(eq(auditEvents.ownerId,user.userId)).orderBy(desc(auditEvents.serverTimestamp)),
  ]);
  const pdf=await PDFDocument.create(), regular=await pdf.embedFont(StandardFonts.Helvetica), bold=await pdf.embedFont(StandardFonts.HelveticaBold);
  const green=rgb(.09,.25,.23), rose=rgb(.69,.27,.36), gray=rgb(.36,.4,.38); let page=pdf.addPage([612,792]), y=742;
  const ensure=(height:number)=>{if(y-height<54){page=pdf.addPage([612,792]);y=742;}};
  const line=(value:string,size=10,font=regular,color=gray,indent=0)=>{for(const part of wrap(value,size,540-indent)){ensure(size+7);page.drawText(part,{x:36+indent,y,size,font,color});y-=size+5;}};
  page.drawText("Narky™. Pattern & Proof",{x:36,y,size:24,font:bold,color:rose});y-=32;page.drawText("Chronological evidence report",{x:36,y,size:16,font:bold,color:green});y-=24;
  line(`Exported ${new Date().toLocaleString()} for ${user.email}`,9);line(`Locked originals: ${events.filter(e=>e.originalHash && e.lockedAt>0).length}   Total records: ${events.length}   Preserved media files: ${media.length}   Audit events: ${audit.length}`,9);y-=8;
  line("Purpose and limitation",12,bold,green);line("This report organizes user-entered observations and preserved media metadata. It may help show clear, consistent, observable patterns, including frequency, repetition, escalation, timelines, impact, and context across personal, parenting, or workplace settings. It does not diagnose any person, determine whether abuse or unlawful conduct occurred, provide legal advice, or guarantee admissibility or a particular professional outcome.",9);y-=12;
  const counts=new Map<string,number>();for(const e of events)counts.set(e.behaviorType,(counts.get(e.behaviorType)||0)+1);line("Documented behavior pattern",12,bold,green);line([...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k}: ${v}`).join("   ")||"No entries recorded.",10);y-=12;
  for(const event of events){ensure(155);page.drawText(event.title,{x:36,y,size:13,font:bold,color:green});y-=18;line(`${new Date(event.occurredAt).toLocaleString()} | ${event.behaviorType} | Severity ${event.severity}/5`,9,regular,rose);if(event.originalHash&&event.lockedAt>0){line(`Server captured: ${new Date(event.capturedAt).toISOString()} | Original locked: ${new Date(event.lockedAt).toISOString()}`,8);line(`Entry fingerprint: ${event.originalHash}`,7);}else line(event.id.startsWith("import-")?"Integrity status: Imported browser record; event date is user supplied and this is not a locked original.":"Integrity status: Legacy record created before locked-original protection was enabled.",8);y-=4;line(`Observed details: ${event.notes}`,9);if(event.impact)line(`Impact: ${event.impact}`,9);if(event.witnesses)line(`Witnesses or context: ${event.witnesses}`,9);const files=media.filter(m=>m.incidentId===event.id);for(const file of files)line(`Media: ${file.fileName} | ${file.contentType} | ${file.sizeBytes} bytes${file.sha256?` | SHA-256 ${file.sha256}`:" | Legacy media"}`,7,regular,gray,12);y-=12;}
  ensure(80);line("Audit trail summary",12,bold,green);for(const item of audit.slice(0,100))line(`${new Date(item.serverTimestamp).toISOString()} | ${item.action} | ${item.incidentId||"account"}`,7);
  const bytes=await pdf.save();return new Response(bytes as BodyInit,{headers:{"Content-Type":"application/pdf","Content-Disposition":`attachment; filename="narky-evidence-${new Date().toISOString().slice(0,10)}.pdf"`,"Cache-Control":"no-store"}});
}

function wrap(text:string,size:number,maxWidth:number){const max=Math.max(20,Math.floor(maxWidth/(size*.53))), words=text.replace(/\s+/g," ").split(" "), lines:string[]=[];let current="";for(const word of words){if((current+" "+word).trim().length>max){if(current)lines.push(current);current=word;}else current=(current+" "+word).trim();}if(current)lines.push(current);return lines;}
