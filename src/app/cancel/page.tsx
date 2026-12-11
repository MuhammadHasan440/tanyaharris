"use client";

import React from "react";
import Link from "next/link";
import { XCircle } from "lucide-react";

export default function CancelPage() {
  return (
    <main style={{ paddingTop: "150px", paddingBottom: "100px" }}>
      <div className="container container-narrow" style={{ textAlign: "center" }}>
        <div
          style={{
            background: "var(--color-bg-card)",
            border: "1px solid var(--color-border-dark)",
            borderRadius: "var(--radius-lg)",
            padding: "54px 36px",
            boxShadow: "var(--shadow-luxury)",
          }}
        >
          <XCircle size={56} style={{ color: "var(--color-burgundy-light)", margin: "0 auto 18px" }} />
          <h1 className="section-title">Checkout Cancelled</h1>
          <p className="section-subtitle" style={{ marginBottom: "30px" }}>
            Your payment was cancelled and your card was not charged. Your items are still saved in your shopping bag.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/cart" className="btn btn-gold">
              Return to Cart →
            </Link>
            <Link href="/book" className="btn btn-outline-gold">
              Browse Store
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
