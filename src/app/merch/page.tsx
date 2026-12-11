"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchPublicMerchClient } from "@/lib/catalog/client";
import { DEFAULT_MERCH } from "@/lib/catalog/defaults";
import { MerchCard } from "@/components/store/MerchCard";
import type { MerchProduct } from "@/types";

export default function MerchPage() {
  const [merch, setMerch] = useState<MerchProduct[]>(DEFAULT_MERCH);

  useEffect(() => {
    fetchPublicMerchClient().then(setMerch);
  }, []);

  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Official Author Store
          </div>
          <h1 className="banner-title">Books &amp; Merchandise</h1>
          <p className="banner-desc">
            Carry the message of faith, healing, and living with exclamation wherever you go with official Tanya Harris apparel and keepsakes.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Merchandise</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "90px 24px" }} id="merchandise">
        <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap", marginBottom: "44px" }}>
          <Link href="/book" className="btn btn-outline-gold btn-sm">
            Books &amp; Bundles
          </Link>
          <a href="#merchandise" className="btn btn-gold btn-sm">
            Merchandise
          </a>
          <Link href="/cart" className="btn btn-outline-gold btn-sm">
            View Shopping Bag
          </Link>
        </div>

        <div className="section-center" style={{ marginBottom: "50px" }}>
          <div className="section-tag">Shop Official Items</div>
          <h2 className="section-title">Official Merchandise</h2>
          <p className="section-subtitle">
            Select your shirt size (S–XXL) and add individual items or combine them with books in your bag.
          </p>
        </div>

        <div className="values-grid">
          {merch.map((item) => (
            <MerchCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <section style={{ background: "#0E0D12", padding: "90px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="book-showcase-grid">
            <div>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img
                  src="/assets/images/merch_collection.jpg"
                  alt="Tanya Harris Official Merch Collection"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>

            <div>
              <div className="section-tag no-after">Official Collection</div>
              <h2 className="section-title">Pair Your Merch With The Book</h2>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.02rem", lineHeight: 1.8, marginBottom: "18px" }}>
                Combine your favorite shirts, signature pen, and bookmark with the{" "}
                <strong>Journey of the Heart Bundle ($49.99)</strong>,{" "}
                <strong>Deluxe Hardcover ($38.95)</strong>,{" "}
                <strong>Paperback ($22.95)</strong>, or{" "}
                <strong>Digital eBook ($9.99)</strong>.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.94rem", lineHeight: 1.8, marginBottom: "28px" }}>
                Orders over $50 qualify for free nationwide shipping.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/book" className="btn btn-gold">
                  Shop Books &amp; Bundles →
                </Link>
                <Link href="/cart" className="btn btn-outline-gold">
                  View Shopping Bag
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
