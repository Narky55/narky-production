import { env } from "@/lib/vercel-env";
import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { memberships } from "../db/schema";
import { getChatGPTUser } from "../app/chatgpt-auth";

export const ACTIVE_MEMBERSHIP_STATUSES = new Set(["active", "trialing"]);

export async function getMembership(ownerId: string) {
  const rows = await getDb().select().from(memberships).where(eq(memberships.ownerId, ownerId)).limit(1);
  return rows[0] ?? null;
}

export function hasAppAccess(status: string | null | undefined) {
  return status ? ACTIVE_MEMBERSHIP_STATUSES.has(status) : false;
}

export function getStripePaymentLink(user: { userId: string; email: string }) {
  const base = env.STRIPE_PAYMENT_LINK_URL;
  if (!base) return null;
  let url:URL;try {url=new URL(base);} catch {return null;}
  if(url.protocol!=="https:" || url.hostname!=="buy.stripe.com")return null;
  url.searchParams.set("client_reference_id", user.userId);
  url.searchParams.set("prefilled_email", user.email);
  return url.toString();
}

export function stripeBillingMode() {
  return env.STRIPE_BILLING_MODE === "live" ? "live" : "sandbox";
}

export async function getActiveMemberUser() {
  const user = await getChatGPTUser();
  if (!user) return null;
  const membership = await getMembership(user.userId);
  return hasAppAccess(membership?.status) ? user : null;
}
