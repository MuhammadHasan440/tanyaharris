"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

export default function CartPage() {
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    totalCount,
    appliedPromo,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState(appliedPromo?.code || "");
  const [promoFeedback, setPromoFeedback] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handlePromo = () => {
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
  };

  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Shopping Bag
          </div>
          <h1 className="banner-title">Your Cart</h1>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Cart</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "60px 24px 100px" }}>
        {items.length === 0 ? (
          <div className="cart-empty-state" style={{ padding: "80px 20px" }}>
            <ShoppingBag size={64} className="cart-empty-icon" />
            <h2 style={{ fontFamily: "var(--font-serif)", marginBottom: "12px" }}>
              Your Shopping Bag is Currently Empty
            </h2>
            <p
              style={{
                fontSize: "1.02rem",
                color: "var(--color-text-muted)",
                maxWidth: "500px",
                margin: "0 auto 30px",
              }}
            >
              Explore <em>Journey of the Heart</em> editions and official Tanya Harris merchandise.
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/book" className="btn btn-gold">
                Shop Books &amp; Bundles
              </Link>
              <Link href="/merch" className="btn btn-outline-gold">
                Shop Merchandise
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "40px" }}
            className="cart-page-grid"
          >
            <div
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border-dark)",
                borderRadius: "var(--radius-lg)",
                padding: "30px",
                boxShadow: "var(--shadow-card)",
                overflowX: "auto",
              }}
            >
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr
                    style={{
                      borderBottom: "1px solid var(--color-border-dark)",
                      fontSize: "0.78rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.16em",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    <th style={{ paddingBottom: "16px" }}>Item</th>
                    <th style={{ paddingBottom: "16px" }}>Price</th>
                    <th style={{ paddingBottom: "16px" }}>Quantity</th>
                    <th style={{ paddingBottom: "16px" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr
                      key={`${item.id}-${item.format}`}
                      style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
                    >
                      <td style={{ padding: "22px 12px", display: "flex", alignItems: "center", gap: "16px" }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: "70px",
                            height: "90px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                        <div>
                          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", fontWeight: 700, color: "var(--color-ivory)", marginBottom: "4px" }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: "0.76rem", color: "var(--color-gold-light)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                            Option: {item.format}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.format)}
                            style={{
                              color: "var(--color-burgundy-light)",
                              fontSize: "0.8rem",
                              textDecoration: "underline",
                              marginTop: "6px",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                      <td style={{ padding: "22px 12px", fontFamily: "var(--font-serif)", color: "var(--color-cream)" }}>
                        ${item.price.toFixed(2)}
                      </td>
                      <td style={{ padding: "22px 12px" }}>
                        <div className="cart-qty-ctrl" style={{ margin: 0 }}>
                          <button
                            type="button"
                            className="cart-qty-btn"
                            onClick={() => updateQuantity(item.id, item.format, -1)}
                          >
                            −
                          </button>
                          <span className="cart-qty-display">{item.quantity}</span>
                          <button
                            type="button"
                            className="cart-qty-btn"
                            onClick={() => updateQuantity(item.id, item.format, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td style={{ padding: "22px 12px", fontFamily: "var(--font-serif)", fontSize: "1.1rem", fontWeight: 700, color: "var(--color-gold-light)" }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ marginTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
                <Link href="/book" className="btn btn-outline-gold btn-sm">
                  ← Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  style={{ color: "var(--color-text-muted)", fontSize: "0.84rem", textDecoration: "underline" }}
                >
                  Clear Entire Cart
                </button>
              </div>
            </div>

            <div>
              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-lg)", padding: "30px", boxShadow: "var(--shadow-card)" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", marginBottom: "22px", paddingBottom: "14px", borderBottom: "1px solid var(--color-border-subtle)" }}>
                  Order Summary
                </h3>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "0.94rem", color: "var(--color-cream)" }}>
                  <span>Subtotal ({totalCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && appliedPromo && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "0.94rem", color: "var(--color-gold-light)" }}>
                    <span>{appliedPromo.label}</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px", fontSize: "0.94rem", color: "var(--color-text-muted)" }}>
                  <span>Shipping &amp; Handling</span>
                  <span>{shipping === 0 ? <strong style={{ color: "#81c784" }}>FREE</strong> : `$${shipping.toFixed(2)}`}</span>
                </div>

                <div style={{ margin: "20px 0", padding: "18px 0", borderTop: "1px dashed var(--color-border-subtle)", borderBottom: "1px dashed var(--color-border-subtle)" }}>
                  <label style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-cream)", display: "block", marginBottom: "8px" }}>
                    Promotional Code
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="e.g. EXCLAMATION10"
                      style={{ flex: 1, padding: "10px 14px", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border-dark)", background: "rgba(0,0,0,0.4)", color: "#fff", fontSize: "0.85rem" }}
                    />
                    <button type="button" className="btn btn-outline-gold btn-sm" onClick={handlePromo}>
                      Apply
                    </button>
                  </div>
                  {promoFeedback && (
                    <div style={{ marginTop: "8px", fontSize: "0.78rem", color: promoFeedback.success ? "#81c784" : "#ef5350" }}>
                      {promoFeedback.message}
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "24px" }}>
                  <span style={{ fontSize: "1.1rem", fontWeight: 700 }}>Total</span>
                  <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", fontWeight: 700, color: "var(--color-gold-light)" }}>
                    ${total.toFixed(2)}
                  </span>
                </div>

                <Link href="/checkout" className="btn btn-gold" style={{ width: "100%", textAlign: "center" }}>
                  Proceed to Secure Checkout →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
