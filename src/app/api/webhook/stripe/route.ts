import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getStripeClient } from "@/lib/stripe/server";
import { getAdminDb, isAdminSdkConfigured } from "@/lib/firebase/admin";

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured." },
      { status: 503 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  let event;
  try {
    const rawBody = await req.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (!isAdminSdkConfigured()) {
      return NextResponse.json(
        { error: "Firebase Admin SDK not configured." },
        { status: 503 }
      );
    }

    try {
      const db = getAdminDb();
      const orderRef = db.collection("orders").doc(session.id);

      // Idempotency check: do not process duplicate webhooks
      const existing = await orderRef.get();
      if (existing.exists) {
        return NextResponse.json({ received: true, duplicate: true });
      }

      const meta = session.metadata || {};
      const items = meta.items ? JSON.parse(meta.items) : [];
      const shippingAddress = meta.shippingAddress
        ? JSON.parse(meta.shippingAddress)
        : {};

      const orderNumber = `TH-${Math.floor(100000 + Math.random() * 900000)}`;
      const now = new Date().toISOString();

      await orderRef.set({
        orderNumber,
        stripeSessionId: session.id,
        paymentIntentId:
          typeof session.payment_intent === "string" ? session.payment_intent : "",
        paymentStatus: session.payment_status === "paid" ? "paid" : "pending",
        fulfillmentStatus: "pending",
        customerName: meta.customerName || session.customer_details?.name || "Customer",
        customerEmail: meta.customerEmail || session.customer_email || "",
        customerPhone: meta.customerPhone || "",
        shippingAddress,
        orderNotes: meta.orderNotes || "",
        items,
        subtotal: Number(meta.subtotal || 0),
        shipping: Number(meta.shipping || 0),
        total: (session.amount_total || 0) / 100,
        currency: (session.currency || "usd").toUpperCase(),
        createdAt: now,
        updatedAt: now,
      });

      // Decrement stock for merchandise items
      for (const item of items) {
        if (item.type === "merch" && item.id) {
          const merchRef = db.collection("merchandise").doc(item.id);
          await merchRef
            .update({
              stock: FieldValue.increment(-Math.max(1, Number(item.quantity) || 1)),
            })
            .catch(() => {
              // Ignore if item was using default fallback and not yet seeded
            });
        }
      }
    } catch (err) {
      console.error("Order recording error:", err);
      return NextResponse.json(
        { error: "Failed to record order." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}
