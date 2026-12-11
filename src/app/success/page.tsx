"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main style={{ paddingTop: "150px", paddingBottom: "100px" }}>
      <div className="container container-narrow" style={{ textAlign: "center" }}>
        <div
          style={{
            background: "var(--color-bg-card)",
            border: "1px solid var(--color-gold)",
            borderRadius: "var(--radius-lg)",
            padding: "54px 36px",
            boxShadow: "var(--shadow-luxury)",
          }}
        >
          <CheckCircle2 size={60} style={{ color: "#81c784", margin: "0 auto 18px" }} />
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Payment Verified
          </div>
          <h1 className="section-title">Thank You for Your Order!</h1>
          <p className="section-subtitle" style={{ marginBottom: "30px" }}>
            Your payment has been processed securely via Stripe and your order has been recorded. You will receive an email confirmation shortly.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-gold">
              Return Home →
            </Link>
            <Link href="/book" className="btn btn-outline-gold">
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
