import { env } from "@/lib/vercel-env";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attachments, auditEvents, exitPlanChecks, incidents, parentingMedia, parentingRecords, shareLinks } from "@/db/schema";
import { readSettings } from "@/lib/account-settings";
import { memberships } from "@/db/schema";
import { getChatGPTUser } from "@/app/chatgpt-auth";

import {purgeSnapshots} from "@/lib/account-backups";

const CONFIRMATION = "DELETE MY NARKY DATA";

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  const db = getDb();
  const [incidentRows, attachmentRows, auditRows, parentingRows, parentingFileRows, checklistRows, sharingRows, settings, membershipRows] = await Promise.all([
    db.select().from(incidents).where(eq(incidents.ownerId, user.userId)),
    db.select().from(attachments).where(eq(attachments.ownerId, user.userId)),
    db.select().from(auditEvents).where(eq(auditEvents.ownerId, user.userId)),
    db.select().from(parentingRecords).where(eq(parentingRecords.ownerId, user.userId)),
    db.select().from(parentingMedia).where(eq(parentingMedia.ownerId, user.userId)),
    db.select().from(exitPlanChecks).where(eq(exitPlanChecks.ownerId, user.userId)),
    db.select().from(shareLinks).where(eq(shareLinks.ownerId, user.userId)),
    readSettings(user.userId),
    db.select().from(memberships).where(eq(memberships.ownerId, user.userId)),
  ]);

  const exportData = {
    format: "narky-complete-account-export-v1",
    exportedAt: new Date().toISOString(),
    account: { email: user.email, displayName: user.displayName },
    householdMembers: settings.householdMembers,
    calendar: settings.calendar,
    membership: membershipRows.map(({lastEventId, ...row}) => row),
    incidents: incidentRows,
    incidentMedia: attachmentRows.map(({ objectKey, metadataJson, ...row }) => ({
      ...row,
      storageReferenceExcluded: Boolean(objectKey),
      metadata: safeJson(metadataJson),
      downloadPath: `/api/media/${row.id}`,
    })),
    auditTrail: auditRows.map(({ detailsJson, ...row }) => ({ ...row, details: safeJson(detailsJson) })),
    parentingRecords: parentingRows,
    parentingMedia: parentingFileRows.map(({ objectKey, ...row }) => ({
      ...row,
      storageReferenceExcluded: Boolean(objectKey),
      downloadPath: `/api/parenting-media/${row.id}`,
    })),
    documentsChecklist: checklistRows,
    sharingLinks: sharingRows.map(({ tokenHash, ...row }) => ({ ...row, tokenHashExcluded: Boolean(tokenHash) })),
    note: "This JSON contains all structured Narky account records and media metadata. For safety, private storage keys and share-token hashes are excluded. Download original media separately from the signed-in website before deletion.",
  };

  return new Response(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="narky-complete-export-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "private, no-store",
    },
  });
}

export async function DELETE(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  let confirmation = "";
  try {
    confirmation = String((await request.json() as {confirmation?:string}).confirmation || "");
  } catch {
    return Response.json({ error: "Confirmation is required" }, { status: 400 });
  }
  if (confirmation !== CONFIRMATION) {
    return Response.json({ error: `Type ${CONFIRMATION} exactly to continue.` }, { status: 400 });
  }

  const db = getDb();
  const [incidentFiles, parentingFiles] = await Promise.all([
    db.select({ objectKey: attachments.objectKey }).from(attachments).where(eq(attachments.ownerId, user.userId)),
    db.select({ objectKey: parentingMedia.objectKey }).from(parentingMedia).where(eq(parentingMedia.ownerId, user.userId)),
  ]);
  const objectKeys = [...incidentFiles, ...parentingFiles].map((row) => row.objectKey).filter(Boolean);

  try {
    await purgeSnapshots(user.userId);
    if (objectKeys.length) await env.BUCKET.delete(objectKeys);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM attachments WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM parenting_media WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM audit_events WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM share_links WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM exit_plan_checks WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM parenting_records WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM incidents WHERE owner_id = ?").bind(user.userId),
      env.DB.prepare("DELETE FROM account_settings WHERE owner_id = ?").bind(user.userId),
    ]);
  } catch (error) {
    console.error("Permanent account-data deletion failed", error);
    return Response.json({ error: "Deletion could not be completed. Your remaining records were not intentionally hidden; contact support for assistance." }, { status: 500 });
  }

  return Response.json({
    deleted: true,
    deletedAt: new Date().toISOString(),
    message: "All Narky records and uploaded media associated with this sign-in were permanently deleted. Your separate ChatGPT account was not deleted.",
  }, { headers: { "Cache-Control": "no-store" } });
}

function safeJson(value: string) {
  try { return JSON.parse(value || "{}"); } catch { return {}; }
}
