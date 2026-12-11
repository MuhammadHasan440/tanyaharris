import React from "react";

export default function PrivacyPage() {
  return (
    <main style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container container-narrow">
        <div className="section-tag no-after">Legal</div>
        <h1 className="section-title">Privacy Policy</h1>
        <p style={{ color: "var(--color-text-muted)", lineHeight: 1.85, marginBottom: "18px" }}>
          Tanya Harris respects your privacy. Information submitted through our contact form or checkout process is used solely to respond to your inquiry or fulfill your order.
        </p>
        <p style={{ color: "var(--color-text-muted)", lineHeight: 1.85 }}>
          Payment processing is handled securely by Stripe; raw credit card numbers are never stored on our servers or in our database.
        </p>
      </div>
    </main>
  );
}
