import { env } from "@/lib/vercel-env";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "../../../../db";
import { memberships } from "../../../../db/schema";

export const dynamic = "force-dynamic";

type StripeObject = Record<string, unknown>;
type StripeEvent = {
  id: string;
  type: string;
  livemode: boolean;
  data: { object: StripeObject };
};

export async function POST(request: Request) {
  const secret = env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const payload = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature || !(await verifyStripeSignature(payload, signature, secret))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  let event: StripeEvent;
  try {
    event = JSON.parse(payload) as StripeEvent;
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const expectedLiveMode = env.STRIPE_BILLING_MODE === "live";
  if (event.livemode !== expectedLiveMode) {
    return NextResponse.json({ error: "Billing mode mismatch" }, { status: 400 });
  }

  const object = event.data.object;
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    await recordCheckout(event.id, object);
  } else if (event.type.startsWith("customer.subscription.")) {
    await recordSubscription(event.id, object);
  } else if (event.type === "invoice.paid") {
    await recordInvoice(event.id, object, "active");
  } else if (event.type === "invoice.payment_failed") {
    await recordInvoice(event.id, object, "past_due");
  }

  return NextResponse.json({ received: true });
}

async function recordCheckout(eventId: string, object: StripeObject) {
  const ownerId = stringValue(object.client_reference_id);
  const customerId = stripeId(object.customer);
  const subscriptionId = stripeId(object.subscription);
  const paymentStatus = stringValue(object.payment_status);
  const customerDetails = object.customer_details as StripeObject | null;
  const email = stringValue(customerDetails?.email) ?? "unknown@stripe.local";
  if (!ownerId || !customerId || !subscriptionId) return;

  const status = paymentStatus === "paid" || paymentStatus === "no_payment_required" ? "active" : "incomplete";
  await getDb().insert(memberships).values({
    ownerId,
    email,
    stripeCustomerId: customerId,
    stripeSubscriptionId: subscriptionId,
    stripeCheckoutSessionId: stringValue(object.id),
    status,
    lastEventId: eventId,
    updatedAt: Date.now(),
  }).onConflictDoUpdate({
    target: memberships.ownerId,
    set: {
      email,
      stripeCustomerId: customerId,
      stripeSubscriptionId: subscriptionId,
      stripeCheckoutSessionId: stringValue(object.id),
      status,
      lastEventId: eventId,
      updatedAt: Date.now(),
    },
  });
}

async function recordSubscription(eventId: string, object: StripeObject) {
  const customerId = stripeId(object.customer);
  if (!customerId) return;
  const periodEnd = numberValue(object.current_period_end);
  await getDb().update(memberships).set({
    stripeSubscriptionId: stringValue(object.id),
    status: stringValue(object.status) ?? "inactive",
    currentPeriodEnd: periodEnd ? periodEnd * 1000 : null,
    cancelAtPeriodEnd: Boolean(object.cancel_at_period_end),
    lastEventId: eventId,
    updatedAt: Date.now(),
  }).where(eq(memberships.stripeCustomerId, customerId));
}

async function recordInvoice(eventId: string, object: StripeObject, status: string) {
  const customerId = stripeId(object.customer);
  if (!customerId) return;
  await getDb().update(memberships).set({ status, lastEventId: eventId, updatedAt: Date.now() })
    .where(eq(memberships.stripeCustomerId, customerId));
}

function stripeId(value: unknown) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) return stringValue((value as StripeObject).id);
  return null;
}

function stringValue(value: unknown) {
  return typeof value === "string" && value.length ? value : null;
}

function numberValue(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

async function verifyStripeSignature(payload: string, header: string, secret: string) {
  const parts = header.split(",");
  const timestamp = parts.find(part => part.startsWith("t="))?.slice(2);
  const signatures = parts.filter(part => part.startsWith("v1=")).map(part => part.slice(3));
  if (!timestamp || signatures.length === 0) return false;
  const timestampNumber = Number(timestamp);
  if (!Number.isFinite(timestampNumber) || Math.abs(Date.now() / 1000 - timestampNumber) > 300) return false;

  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}.${payload}`));
  const expected = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return signatures.some(signature => constantTimeEqual(signature, expected));
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let index = 0; index < a.length; index += 1) mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return mismatch === 0;
}
