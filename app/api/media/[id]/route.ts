import { NextResponse } from "next/server";
import { env } from "@/lib/vercel-env";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attachments } from "@/db/schema";
import { getChatGPTUser as getActiveMemberUser } from "@/app/chatgpt-auth";
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getActiveMemberUser(); if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 403 });
  const { id } = await context.params; const [record] = await getDb().select().from(attachments).where(and(eq(attachments.id, id), eq(attachments.ownerId, user.userId))).limit(1);
  if (!record) return NextResponse.json({ error: "Not found" }, { status: 404 }); const object = await env.BUCKET.get(record.objectKey); if (!object) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return new Response(object.body, { headers: { "Content-Type": record.contentType, "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(record.fileName)}`, "Cache-Control": "private, no-store" } });
}
