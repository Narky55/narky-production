import { NextResponse } from "next/server";
import { env } from "@/lib/vercel-env";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attachments, auditEvents, incidents } from "@/db/schema";
import { getActiveMemberUser } from "@/lib/billing";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { BEHAVIOR_CATEGORIES } from "@/lib/behavior-suggestions";
const allowedTypes = new Set<string>(BEHAVIOR_CATEGORIES);
const allowedUploadTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/avif",
  "image/bmp",
  "image/tiff",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
]);
export async function GET() {
  const user = await getChatGPTUser();
  if (!user)
    return NextResponse.json(
      { error: "Active membership required" },
      { status: 403 },
    );
  const db = getDb();
  const rows = await db
    .select()
    .from(incidents)
    .where(eq(incidents.ownerId, user.userId))
    .orderBy(desc(incidents.occurredAt));
  const media = await db
    .select()
    .from(attachments)
    .where(eq(attachments.ownerId, user.userId));
  return NextResponse.json(
    rows.map((row) => ({
      ...row,
      integrityStatus:
        row.originalHash && row.lockedAt > 0
          ? "Original locked"
          : row.id.startsWith("import-") ? "Imported browser record" : "Legacy record",
      attachments: media
        .filter((item) => item.incidentId === row.id)
        .map((item) => ({
          id: item.id,
          fileName: item.fileName,
          contentType: item.contentType,
          sizeBytes: item.sizeBytes,
          sha256: item.sha256,
          metadata: JSON.parse(item.metadataJson || "{}"),
          url: `/api/media/${item.id}`,
        })),
    })),
  );
}
export async function POST(request: Request) {
  const user = await getActiveMemberUser();
  if (!user)
    return NextResponse.json(
      { error: "Active membership required" },
      { status: 403 },
    );
  const form = await request.formData();
  const title = String(form.get("title") || "").trim(),
    notes = String(form.get("notes") || "").trim();
  const behaviorType = String(form.get("behaviorType") || "Other"),
    severity = Number(form.get("severity") || 1);
  const occurredAt = new Date(String(form.get("occurredAt") || ""));
  if (
    !title ||
    !notes ||
    Number.isNaN(occurredAt.getTime()) ||
    !allowedTypes.has(behaviorType) ||
    severity < 1 ||
    severity > 5
  )
    return NextResponse.json(
      { error: "Please complete the required fields." },
      { status: 400 },
    );
  const files = form
    .getAll("files")
    .filter((value): value is File => value instanceof File && value.size > 0);
  if (files.some((file) => file.size > 100 * 1024 * 1024))
    return NextResponse.json(
      { error: "Each file must be 100 MB or smaller." },
      { status: 413 },
    );
  if (files.some((file) => !allowedUploadTypes.has(file.type.toLowerCase())))
    return NextResponse.json(
      {
        error:
          "Upload photos, screenshots, PDFs, Word documents, or text files only.",
      },
      { status: 415 },
    );
  const requestedId=String(form.get("requestId")||"");
  if(requestedId && !/^[0-9a-f-]{36}$/.test(requestedId)) return NextResponse.json({error:"Invalid save identifier"},{status:400});
  const id = requestedId || crypto.randomUUID(),
    now = new Date(),
    db = getDb();
  const jurisdiction = String(form.get("jurisdiction") || "").trim();
  const canonical = JSON.stringify({
    id,
    title,
    notes,
    behaviorType,
    severity,
    occurredAt: occurredAt.toISOString(),
    impact: String(form.get("impact") || "").trim(),
    witnesses: String(form.get("witnesses") || "").trim(),
    jurisdiction,
    capturedAt: now.toISOString(),
  });
  const originalHash = await sha256(new TextEncoder().encode(canonical));
  const [existing]=await db.select().from(incidents).where(and(eq(incidents.id,id),eq(incidents.ownerId,user.userId))).limit(1);
  if(existing)return NextResponse.json({id},{status:201});
  const uploads:string[]=[];
  try {
  const writes:any[]=[db.insert(incidents).values({id,ownerId:user.userId,title,notes,behaviorType,severity,occurredAt:occurredAt.getTime(),impact:String(form.get("impact")||"").trim(),witnesses:String(form.get("witnesses")||"").trim(),jurisdiction,consentConfirmed:false,originalHash,capturedAt:now.getTime(),lockedAt:now.getTime(),createdAt:now.getTime()}),db.insert(auditEvents).values({id:crypto.randomUUID(),ownerId:user.userId,incidentId:id,action:"ORIGINAL_LOCKED",detailsJson:JSON.stringify({hash:originalHash,serverCapturedAt:now.toISOString()}),serverTimestamp:now.getTime()})];
  for(const file of files){
    const mediaId=crypto.randomUUID(),key=`${user.userId}/${id}/${mediaId}`,bytes=new Uint8Array(await file.arrayBuffer()),fileHash=await sha256(bytes);
    uploads.push(key);
    const metadata={originalName:file.name,contentType:file.type,sizeBytes:file.size,lastModified:file.lastModified||null,capturedBy:"authenticated upload",uploadedAt:now.toISOString()};
    await env.BUCKET.put(key,bytes,{httpMetadata:{contentType:file.type},customMetadata:{sha256:fileHash,incidentId:id}});
    writes.push(db.insert(attachments).values({id:mediaId,incidentId:id,ownerId:user.userId,objectKey:key,fileName:file.name,contentType:file.type,sizeBytes:file.size,sha256:fileHash,metadataJson:JSON.stringify(metadata),createdAt:now.getTime()}));
    writes.push(db.insert(auditEvents).values({id:crypto.randomUUID(),ownerId:user.userId,incidentId:id,action:"MEDIA_PRESERVED",detailsJson:JSON.stringify({mediaId,fileName:file.name,sha256:fileHash,sizeBytes:file.size}),serverTimestamp:now.getTime()}));
  }
  await Promise.all(writes);
  return NextResponse.json({id},{status:201});
  } catch(error){
    // A concurrent repeat may have committed this identifier already.
    const [committed]=await db.select().from(incidents).where(and(eq(incidents.id,id),eq(incidents.ownerId,user.userId))).limit(1);
    if(uploads.length)await env.BUCKET.delete(uploads).catch(()=>{});
    if(committed)return NextResponse.json({id},{status:201});
    console.error("Incident save failed",error);
    return NextResponse.json({error:"The entry was not saved. Keep this form open and retry; your originals remain on your device."},{status:503});
  }
}

async function sha256(bytes: Uint8Array) {
  const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
