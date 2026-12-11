"use client";

import React, { useState } from "react";
import type { MerchProduct, ShirtSize } from "@/types";
import { useCart } from "@/components/providers/CartProvider";

export function MerchCard({ product }: { product: MerchProduct }) {
  const { addItem, showToast } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [sizeError, setSizeError] = useState(false);

  const handleAdd = () => {
    if (product.requiresSize && !selectedSize) {
      setSizeError(true);
      showToast("Please select a T-shirt size (S, M, L, XL, XXL) before adding to your bag.");
      return;
    }
    setSizeError(false);

    addItem({
      id: product.id,
      type: "merch",
      title: product.name,
      format: product.requiresSize ? `Size ${selectedSize}` : product.category === "keepsake" ? "Keepsake" : "Standard",
      size: product.requiresSize ? (selectedSize as ShirtSize) : undefined,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <article
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border-dark)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div
        style={{
          position: "relative",
          height: "300px",
          background: "#0B0A0E",
          borderBottom: "1px solid var(--color-border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          padding: "14px",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
        <span
          style={{
            position: "absolute",
            top: "14px",
            left: "14px",
            background: "rgba(10, 10, 12, 0.85)",
            border: "1px solid var(--color-gold)",
            color: "var(--color-gold-light)",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "5px 12px",
            borderRadius: "var(--radius-full)",
          }}
        >
          {product.category}
        </span>
      </div>

      <div style={{ padding: "26px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: "12px",
            marginBottom: "10px",
          }}
        >
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", fontWeight: 700, color: "var(--color-ivory)" }}>
            {product.name}
          </h3>
          <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", fontWeight: 700, color: "var(--color-gold-light)", flexShrink: 0 }}>
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "20px", flex: 1 }}>
          {product.description}
        </p>

        {product.requiresSize && product.sizes.length > 0 && (
          <div className="form-group" style={{ marginBottom: "18px" }}>
            <label className="form-label" htmlFor={`size-${product.id}`}>
              Select Size *
            </label>
            <select
              id={`size-${product.id}`}
              className="form-control"
              value={selectedSize}
              onChange={(e) => {
                setSelectedSize(e.target.value);
                setSizeError(false);
              }}
              style={sizeError ? { borderColor: "#ef5350" } : undefined}
              required
            >
              <option value="">Choose Size (Required)...</option>
              {product.sizes.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
            {sizeError && (
              <div style={{ color: "#ef5350", fontSize: "0.78rem", marginTop: "6px" }}>
                Please select a size before adding to your bag.
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          className="btn btn-gold"
          style={{ width: "100%", textAlign: "center" }}
          onClick={handleAdd}
          disabled={product.stock <= 0}
        >
          {product.stock <= 0
            ? "Out of Stock"
            : `Add to Bag – $${product.price.toFixed(2)} →`}
        </button>
      </div>
    </article>
  );
}
