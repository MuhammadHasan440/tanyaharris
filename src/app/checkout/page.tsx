"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

export default function CheckoutPage() {
  const { items, subtotal, shipping, total } = useCart();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "US",
    orderNotes: "",
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            type: i.type,
            format: i.format,
            size: i.size,
            quantity: i.quantity,
          })),
          customer: form,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to initiate checkout.");
        setLoading(false);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setErrorMsg("Payment session URL missing.");
        setLoading(false);
      }
    } catch {
      setErrorMsg("Network error while connecting to checkout.");
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Encrypted Payment
          </div>
          <h1 className="banner-title">Secure Checkout</h1>
          <div className="breadcrumb-nav">
            <Link href="/cart">Cart</Link>
            <span className="separator">/</span>
            <span>Checkout</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "70px 24px 100px" }}>
        {items.length === 0 ? (
          <div className="cart-empty-state">
            <h2 style={{ fontFamily: "var(--font-serif)", marginBottom: "12px" }}>
              Your Bag is Empty
            </h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "24px" }}>
              Please add a book or merchandise item before checking out.
            </p>
            <Link href="/book" className="btn btn-gold">
              Browse Books &amp; Merch
            </Link>
          </div>
        ) : (
          <div
            style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "44px", alignItems: "flex-start" }}
            className="cart-page-grid"
          >
            <form
              onSubmit={handleSubmit}
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border-dark)",
                borderRadius: "var(--radius-lg)",
                padding: "40px 36px",
                boxShadow: "var(--shadow-luxury)",
              }}
            >
              <h2 style={{ fontSize: "1.6rem", marginBottom: "24px" }}>
                Customer &amp; Shipping Information
              </h2>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-name">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-email">Email Address *</label>
                  <input
                    id="chk-email"
                    type="email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-phone">Phone Number *</label>
                <input
                  id="chk-phone"
                  type="tel"
                  className="form-control"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-address">Shipping Address *</label>
                <input
                  id="chk-address"
                  type="text"
                  className="form-control"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-city">City *</label>
                  <input
                    id="chk-city"
                    type="text"
                    className="form-control"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-state">State / Province *</label>
                  <input
                    id="chk-state"
                    type="text"
                    className="form-control"
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-zip">ZIP / Postal Code *</label>
                  <input
                    id="chk-zip"
                    type="text"
                    className="form-control"
                    required
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-country">Country *</label>
                  <input
                    id="chk-country"
                    type="text"
                    className="form-control"
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-notes">Order Notes (Optional)</label>
                <textarea
                  id="chk-notes"
                  rows={3}
                  className="form-control"
                  placeholder="Book dedication name or delivery instructions..."
                  value={form.orderNotes}
                  onChange={(e) => setForm({ ...form, orderNotes: e.target.value })}
                />
              </div>

              {errorMsg && (
                <div className="form-feedback error" style={{ display: "block", marginBottom: "18px" }}>
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-gold"
                style={{ width: "100%", textAlign: "center" }}
                disabled={loading}
              >
                {loading ? "Preparing Secure Payment..." : `Pay $${total.toFixed(2)} with Stripe →`}
              </button>

              <div style={{ textAlign: "center", marginTop: "14px", fontSize: "0.78rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                <Lock size={14} />
                Raw card details are never collected or stored on our servers.
              </div>
            </form>

            {/* Order Summary */}
            <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-lg)", padding: "30px", boxShadow: "var(--shadow-card)" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", marginBottom: "18px", paddingBottom: "12px", borderBottom: "1px solid var(--color-border-subtle)" }}>
                Order Summary
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.format}`}
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "0.9rem" }}
                  >
                    <div>
                      <div style={{ color: "var(--color-ivory)", fontWeight: 600 }}>
                        {item.title} × {item.quantity}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-gold-light)" }}>
                        {item.format}
                      </div>
                    </div>
                    <div style={{ color: "var(--color-cream)", fontWeight: 600 }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid var(--color-border-subtle)", paddingTop: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.92rem", color: "var(--color-cream)" }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.92rem", color: "var(--color-text-muted)" }}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", fontWeight: 700, color: "var(--color-gold-light)", borderTop: "1px solid var(--color-border-dark)", paddingTop: "12px", marginTop: "6px" }}>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
