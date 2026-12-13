import HomeButton from "../../home-button";
import { and, desc, eq, gt, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { attachments, incidents, shareLinks } from "@/db/schema";

export const dynamic = "force-dynamic";
export default async function SharedEvidence({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params,
    tokenHash = await hash(token),
    db = getDb(),
    now = Date.now();
  const [share] = await db
    .select()
    .from(shareLinks)
    .where(
      and(
        eq(shareLinks.tokenHash, tokenHash),
        gt(shareLinks.expiresAt, now),
        isNull(shareLinks.revokedAt),
      ),
    )
    .limit(1);
  if (!share)
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f1ec] p-6">
        <section className="max-w-lg rounded-2xl border bg-white p-8 text-center">
          <h1 className="font-serif text-3xl text-[#173f3a]">
            Link unavailable
          </h1>
          <p className="mt-3 text-[#66716d]">
            This private review link has expired or was revoked.
          </p>
          <HomeButton className="mt-6"/>
        </section>
      </main>
    );
  const [events, media] = await Promise.all([
    db
      .select()
      .from(incidents)
      .where(eq(incidents.ownerId, share.ownerId))
      .orderBy(desc(incidents.occurredAt)),
    db.select().from(attachments).where(eq(attachments.ownerId, share.ownerId)),
  ]);
  const selected = new Set<string>(JSON.parse(share.incidentIdsJson || "[]"));
  const visibleEvents = events.filter(e=>selected.has(e.id));
  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 py-8 text-[#202522]">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-[#173f3a] p-6 text-white">
          <HomeButton className="float-right"/>
          <p className="text-sm font-semibold text-[#d8b36a]">
            READ-ONLY PROFESSIONAL REVIEW
          </p>
          <h1 className="mt-2 font-serif text-3xl">Narky. Pattern & Proof</h1>
          <p className="mt-2 text-white/70">
            Chronological records with integrity details. Expires{" "}
            {new Date(share.expiresAt).toLocaleDateString()}.
          </p>
        </header>
        <div className="mt-5 space-y-4">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-[#173f3a]">
                    {event.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#66716d]">
                    {new Date(event.occurredAt).toLocaleString()} · {event.behaviorType} ·
                    Severity {event.severity}/5
                  </p>
                </div>
                <span className="h-fit rounded-full bg-[#e4efe9] px-3 py-1 text-xs font-semibold text-[#23584f]">
                  {event.originalHash && event.lockedAt > 0
                    ? "Original locked"
                    : "Legacy record"}
                </span>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6">
                {event.notes}
              </p>
              {event.impact && (
                <p className="mt-3 text-sm">
                  <strong>Impact:</strong> {event.impact}
                </p>
              )}
              <div className="mt-4 rounded-xl bg-[#f4f1ec] p-3 text-xs leading-5 text-[#66716d]">
                {event.originalHash && event.lockedAt > 0 ? (
                  <>
                    <p>
                      <strong>Server captured:</strong>{" "}
                      {new Date(event.capturedAt).toISOString()}
                    </p>
                    <p className="break-all">
                      <strong>Entry fingerprint:</strong> {event.originalHash}
                    </p>
                  </>
                ) : (
                  <p>
                    <strong>Integrity status:</strong> Created before
                    locked-original protection was enabled.
                  </p>
                )}
                {media
                  .filter((m) => m.incidentId === event.id)
                  .map((file) => (
                    <p key={file.id} className="mt-2 break-all">
                      <strong>{file.fileName}:</strong>{" "}
                      {file.sha256 ? `SHA-256 ${file.sha256}` : "Legacy media"}
                    </p>
                  ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-5 text-[#75827d]">
          This view organizes user-entered observations. It does not diagnose a
          person, provide legal advice, or guarantee that a court will admit any
          record.
        </p>
      </div>
    </main>
  );
}
async function hash(value: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
