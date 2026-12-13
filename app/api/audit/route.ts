import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { auditEvents } from "@/db/schema";
import { getActiveMemberUser } from "@/lib/billing";

export async function GET() {
  const user = await getActiveMemberUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const rows = await getDb().select().from(auditEvents).where(eq(auditEvents.ownerId, user.userId)).orderBy(desc(auditEvents.serverTimestamp)).limit(100);
  return NextResponse.json(rows.map((row) => ({ ...row, details: JSON.parse(row.detailsJson || "{}") })));
}
