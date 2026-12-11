import { NextRequest, NextResponse } from "next/server";
import { findTrustedProductById } from "@/lib/catalog/server";
import { getStripeClient } from "@/lib/stripe/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface IncomingCartItem {
  id: string;
  type: "book" | "merch";
  format?: string;
  size?: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  try {
    const stripe = getStripeClient();
    if (!stripe) {
      return NextResponse.json(
        {
          error:
            "Stripe payment gateway is not configured. Set STRIPE_SECRET_KEY in environment variables before accepting live payments.",
          code: "STRIPE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const items = Array.isArray(body.items) ? (body.items as IncomingCartItem[]) : [];
    const customer = body.customer || {};

    const customerName = String(customer.name || "").trim();
    const customerEmail = String(customer.email || "").trim().toLowerCase();
    const customerPhone = String(customer.phone || "").trim();
    const address = String(customer.address || "").trim();
    const city = String(customer.city || "").trim();
    const state = String(customer.state || "").trim();
    const postalCode = String(customer.postalCode || "").trim();
    const country = String(customer.country || "US").trim();
    const orderNotes = String(customer.orderNotes || "").trim().slice(0, 500);

    if (!customerName || !EMAIL_RE.test(customerEmail) || !customerPhone) {
      return NextResponse.json(
        { error: "Full name, valid email address, and phone number are required." },
        { status: 400 }
      );
    }

    if (!address || !city || !state || !postalCode || !country) {
      return NextResponse.json(
        { error: "Complete shipping address is required." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Your shopping bag is empty." },
        { status: 400 }
      );
    }

    const lineItems: Array<{
      price_data: {
        currency: "usd";
        product_data: {
          name: string;
          description?: string;
        };
        unit_amount: number;
      };
      quantity: number;
    }> = [];

    const trustedSummary: Array<{
      id: string;
      type: "book" | "merch";
      title: string;
      format: string;
      size: string;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }> = [];

    let subtotalCents = 0;
    let hasPhysical = false;

    for (const rawItem of items) {
      const id = String(rawItem.id || "").trim();
      const type = rawItem.type === "merch" ? "merch" : "book";
      const quantity = Math.min(50, Math.max(1, parseInt(String(rawItem.quantity), 10) || 1));
      const size = String(rawItem.size || "").trim();
      const format = String(rawItem.format || "").trim();

      const trusted = await findTrustedProductById(id, type);
      if (!trusted) {
        return NextResponse.json(
          { error: `Product "${id}" is unavailable or invalid.` },
          { status: 400 }
        );
      }

      if (type === "merch") {
        if (typeof trusted.stock === "number" && trusted.stock < quantity) {
          return NextResponse.json(
            { error: `Insufficient stock for ${trusted.title}.` },
            { status: 400 }
          );
        }
        if (trusted.requiresSize) {
          const normalizedSize = size || format.replace(/^Size\s+/i, "");
          if (!normalizedSize || (trusted.sizes?.length && !trusted.sizes.includes(normalizedSize))) {
            return NextResponse.json(
              { error: `Please select a valid size for ${trusted.title}.` },
              { status: 400 }
            );
          }
        }
      }

      const isDigital =
        format.toLowerCase().includes("ebook") ||
        format.toLowerCase().includes("digital");
      if (!isDigital) {
        hasPhysical = true;
      }

      subtotalCents += trusted.priceInCents * quantity;
      const displayFormat = size ? `Size ${size}` : format || "Standard";

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: trusted.title,
            description: displayFormat,
          },
          unit_amount: trusted.priceInCents,
        },
        quantity,
      });

      trustedSummary.push({
        id: trusted.id,
        type,
        title: trusted.title,
        format: displayFormat,
        size: size || "",
        quantity,
        unitPrice: trusted.priceInCents / 100,
        lineTotal: (trusted.priceInCents * quantity) / 100,
      });
    }

    // Shipping: $4.99 for physical orders under $50
    const shippingCents =
      hasPhysical && subtotalCents < 5000 ? 499 : 0;

    if (shippingCents > 0) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Standard Shipping",
            description: "Free shipping on orders $50+",
          },
          unit_amount: shippingCents,
        },
        quantity: 1,
      });
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      `${req.headers.get("x-forwarded-proto") || "https"}://${req.headers.get("host")}`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: lineItems,
      customer_email: customerEmail,
      metadata: {
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress: JSON.stringify({
          line1: address,
          city,
          state,
          postalCode,
          country,
        }),
        orderNotes,
        subtotal: (subtotalCents / 100).toFixed(2),
        shipping: (shippingCents / 100).toFixed(2),
        items: JSON.stringify(trustedSummary),
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
    });

    return NextResponse.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: "Unable to initiate checkout session." },
      { status: 500 }
    );
  }
}
