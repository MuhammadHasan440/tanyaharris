import React from "react";

export default function ShippingReturnsPage() {
  return (
    <main style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container container-narrow">
        <div className="section-tag no-after">Store Policy</div>
        <h1 className="section-title">Shipping &amp; Returns</h1>
        <p style={{ color: "var(--color-text-muted)", lineHeight: 1.85, marginBottom: "18px" }}>
          Physical book and merchandise orders ship nationwide. Orders over $50 qualify for free standard shipping.
        </p>
        <p style={{ color: "var(--color-text-muted)", lineHeight: 1.85 }}>
          For order support or damaged-item replacements, please contact{" "}
          <a href="mailto:mrstaharris@gmail.com" style={{ color: "var(--color-gold-light)", textDecoration: "underline" }}>
            mrstaharris@gmail.com
          </a>.
        </p>
      </div>
    </main>
  );
}
