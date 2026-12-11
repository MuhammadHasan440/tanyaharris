"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, X, Lock, Check } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    discount,
    shipping,
    total,
    appliedPromo,
    toastMessage,
  } = useCart();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeDrawer]);

  return (
    <>
      <div
        className={`cart-drawer-overlay${isDrawerOpen ? " active" : ""}`}
        onClick={closeDrawer}
      />
      <aside
        className={`cart-drawer${isDrawerOpen ? " active" : ""}`}
        aria-label="Shopping Cart Drawer"
      >
        <div className="cart-drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ShoppingBag size={22} style={{ color: "var(--color-gold)" }} />
            <h3 className="cart-drawer-title">Your Reading Bag</h3>
          </div>
          <button
            type="button"
            className="cart-drawer-close"
            aria-label="Close Shopping Cart"
            onClick={closeDrawer}
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} className="cart-empty-icon" />
              <h4 style={{ fontFamily: "var(--font-serif)", marginBottom: "8px" }}>
                Your Shopping Bag is Empty
              </h4>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-text-muted)",
                  marginBottom: "24px",
                }}
              >
                Discover Tanya Harris&apos;s transformative book and official merchandise.
              </p>
              <Link
                href="/book"
                className="btn btn-outline-gold btn-sm"
                onClick={closeDrawer}
              >
                Explore Books &amp; Merch
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.format}`}
                className="cart-item-row"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-thumb"
                />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-format">{item.format}</div>
                  <div className="cart-item-price">
                    ${(item.price * item.quantity).toFixed(2)} ($
                    {item.price.toFixed(2)} ea)
                  </div>
                  <div className="cart-qty-ctrl">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.id, item.format, -1)}
                    >
                      −
                    </button>
                    <span className="cart-qty-display">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.id, item.format, 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => removeItem(item.id, item.format)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span className="cart-subtotal-label">Subtotal</span>
              <span className="cart-subtotal-val">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && appliedPromo && (
              <div
                className="cart-subtotal-row"
                style={{ fontSize: "0.88rem", color: "var(--color-gold-light)" }}
              >
                <span>Promo ({appliedPromo.label})</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div
              className="cart-subtotal-row"
              style={{
                fontSize: "0.84rem",
                color: "var(--color-text-muted)",
                marginBottom: "16px",
              }}
            >
              <span>Estimated Shipping</span>
              <span>
                {shipping === 0 ? (
                  <strong style={{ color: "#81c784" }}>FREE</strong>
                ) : (
                  `$${shipping.toFixed(2)}`
                )}
              </span>
            </div>
            <div
              className="cart-subtotal-row"
              style={{
                borderTop: "1px solid var(--color-border-dark)",
                paddingTop: "12px",
                marginBottom: "20px",
              }}
            >
              <span style={{ fontWeight: 700 }}>Order Total</span>
              <span
                className="cart-subtotal-val"
                style={{ color: "var(--color-gold)" }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link
                href="/checkout"
                className="btn btn-gold"
                style={{ width: "100%", textAlign: "center" }}
                onClick={closeDrawer}
              >
                Proceed to Secure Checkout →
              </Link>
              <Link
                href="/cart"
                className="btn btn-outline-gold btn-sm"
                style={{ width: "100%", textAlign: "center" }}
                onClick={closeDrawer}
              >
                View Detailed Cart &amp; Promo
              </Link>
            </div>
            <div
              style={{
                textAlign: "center",
                marginTop: "12px",
                fontSize: "0.72rem",
                color: "var(--color-text-muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              }}
            >
              <Lock size={13} />
              256-Bit SSL Encrypted Checkout
            </div>
          </div>
        )}
      </aside>

      {toastMessage && (
        <div
          id="cart-toast"
          style={{
            position: "fixed",
            bottom: "28px",
            right: "28px",
            background: "var(--grad-burgundy)",
            color: "#fff",
            padding: "14px 22px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-gold)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
            fontSize: "0.9rem",
            fontWeight: 600,
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Check size={18} style={{ color: "#F5D77D", flexShrink: 0 }} />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
