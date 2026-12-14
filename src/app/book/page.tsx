"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Feather, ShieldCheck, Truck, ExternalLink } from "lucide-react";
import { fetchPublicBooksClient, fetchPublicMerchClient } from "@/lib/catalog/client";
import { DEFAULT_BOOKS, DEFAULT_MERCH } from "@/lib/catalog/defaults";
import { useCart } from "@/components/providers/CartProvider";
import { MerchCard } from "@/components/store/MerchCard";
import type { BookProduct, MerchProduct } from "@/types";

export default function BookPage() {
  const { addItem } = useCart();
  const [books, setBooks] = useState<BookProduct[]>(DEFAULT_BOOKS);
  const [merch, setMerch] = useState<MerchProduct[]>(DEFAULT_MERCH);
  const [selectedBook, setSelectedBook] = useState<BookProduct>(
    DEFAULT_BOOKS.find((b) => b.id === "book-hardcover") || DEFAULT_BOOKS[0]
  );
  const [coverSrc, setCoverSrc] = useState("/assets/images/book_mockup_3d.jpg");
  const [coverSide, setCoverSide] = useState<"front" | "back">("front");

  useEffect(() => {
    fetchPublicBooksClient().then((loaded) => {
      setBooks(loaded);
      const hardcover =
        loaded.find((b) => b.id === "book-hardcover" || b.format.toLowerCase().includes("hardcover")) ||
        loaded.find((b) => !b.isExternalOnly);
      if (hardcover) setSelectedBook(hardcover);
    });
    fetchPublicMerchClient().then(setMerch);
  }, []);

  const bundleBook = books.find((b) => b.id === "bundle-luxury" || b.format.toLowerCase().includes("bundle"));
  const editionBooks = books.filter((b) => b.id !== bundleBook?.id);

  return (
    <main>
      {/* Page Banner */}
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Official Author Bookstore
          </div>
          <h1 className="banner-title">Journey of the Heart</h1>
          <p className="banner-desc">
            Should I Stay, or Should I Go? — A masterwork of discernment, emotional restoration, and stepping into destiny with exclamation.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Bookstore</span>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="container" style={{ paddingTop: "48px", paddingBottom: "10px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
          <a href="#books-bundles" className="btn btn-gold btn-sm">
            Books &amp; Bundles
          </a>
          <a href="#merchandise" className="btn btn-outline-gold btn-sm">
            Merchandise
          </a>
          <Link href="/cart" className="btn btn-outline-gold btn-sm">
            View Shopping Bag
          </Link>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="container" style={{ padding: "70px 24px 90px" }} id="books-bundles">
        <div className="book-showcase-grid" style={{ alignItems: "flex-start" }}>
          {/* Left: Book Visual & Front/Back Cover Switcher */}
          <div>
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid var(--color-border-dark)",
                boxShadow: "var(--shadow-luxury)",
                background: "#fff",
              }}
            >
              <img
                src={coverSrc}
                alt="Journey of the Heart Book Cover"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  left: "20px",
                  background: "rgba(10,10,12,0.85)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid var(--color-gold)",
                  padding: "8px 14px",
                  borderRadius: "30px",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  color: "var(--color-gold-light)",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Award size={14} style={{ color: "var(--color-gold)" }} />
                Award-Winning Release
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginTop: "16px" }}>
              <button
                type="button"
                className={`btn btn-sm ${coverSide === "front" ? "btn-gold" : "btn-outline-gold"}`}
                style={{ width: "100%", textAlign: "center" }}
                onClick={() => {
                  setCoverSide("front");
                  setCoverSrc(selectedBook.coverImage || "/assets/images/book_mockup_3d.jpg");
                }}
              >
                Front Cover
              </button>
              <button
                type="button"
                className={`btn btn-sm ${coverSide === "back" ? "btn-gold" : "btn-outline-gold"}`}
                style={{ width: "100%", textAlign: "center" }}
                onClick={() => {
                  setCoverSide("back");
                  setCoverSrc("/assets/images/book_back_cover.jpg");
                }}
              >
                Back Cover
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginTop: "24px" }}>
              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "14px", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                <Feather size={20} style={{ color: "var(--color-gold)", margin: "0 auto 6px" }} />
                <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-cream)" }}>Signed By Author</div>
              </div>
              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "14px", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                <ShieldCheck size={20} style={{ color: "var(--color-gold)", margin: "0 auto 6px" }} />
                <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-cream)" }}>Stripe Secure</div>
              </div>
              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "14px", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                <Truck size={20} style={{ color: "var(--color-gold)", margin: "0 auto 6px" }} />
                <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-cream)" }}>Fast Shipping</div>
              </div>
            </div>
          </div>

          {/* Right: Book Buying Details */}
          <div>
            <div className="section-tag no-after">By Tanya Harris</div>
            <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.1rem)", marginBottom: "6px", fontWeight: 700 }}>
              Journey of the Heart
            </h2>
            <div style={{ fontFamily: "var(--font-script)", fontSize: "2.3rem", color: "var(--color-burgundy-light)", marginBottom: "18px" }}>
              Should I Stay, or Should I Go?
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <div style={{ color: "var(--color-gold)", fontSize: "1.1rem", letterSpacing: "2px" }}>★★★★★</div>
              <span style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>(4.9 / 5.0 based on 420+ reader reviews)</span>
            </div>

            <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "30px" }}>
              At some point in our lives, each of us reaches a sacred and terrifying crossroad. A relationship, a career, a silent prayer, or a dream that feels too heavy to carry and too precious to abandon. <em>Journey of the Heart</em> is Tanya Harris’s candid, faith-anchored companion for anyone wrestling with whether to hold on or release—guiding you gently toward the stillness where God&apos;s voice is clearest.
            </p>

            {/* Format Chooser */}
            <div style={{ marginBottom: "30px" }}>
              <label style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--color-cream)", display: "block", marginBottom: "12px", fontWeight: 700 }}>
                Select Your Edition:
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }} className="form-grid-2">
                {editionBooks.map((book) =>
                  book.isExternalOnly && book.externalUrl ? (
                    <a
                      key={book.id}
                      href={book.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="format-pill"
                      style={{ padding: "16px", textDecoration: "none" }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px" }}>
                        <span className="format-name">{book.format}</span>
                        <span className="format-price" style={{ fontSize: "0.9rem" }}>Audible ↗</span>
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>
                        {book.id === "book-audiobook" && book.description.includes("Tanya Harris")
                          ? "5⭐️ Audible Narrated by Shaunte N. Listen directly on Audible."
                          : book.description}
                      </div>
                    </a>
                  ) : (
                    <button
                      key={book.id}
                      type="button"
                      className={`format-pill${selectedBook.id === book.id ? " active" : ""}`}
                      style={{ padding: "16px", textAlign: "left" }}
                      onClick={() => {
                        setSelectedBook(book);
                        if (coverSide === "front" && book.coverImage) {
                          setCoverSrc(book.coverImage);
                        }
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px", width: "100%" }}>
                        <span className="format-name">{book.format}</span>
                        <span className="format-price">${book.price.toFixed(2)}</span>
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{book.description}</div>
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Bundle Card */}
            {bundleBook && (
              <div style={{ background: "var(--grad-wine-gold)", border: "1px solid var(--color-gold)", borderRadius: "var(--radius-md)", padding: "20px 24px", marginBottom: "28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-gold-light)", fontWeight: 700 }}>
                    Exclusive Collector&apos;s Bundle
                  </div>
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "#fff", margin: "2px 0" }}>
                    {bundleBook.title}
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--color-cream-muted)" }}>
                    {bundleBook.subtitle || bundleBook.description}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() =>
                    addItem({
                      id: bundleBook.id,
                      type: "book",
                      title: bundleBook.title,
                      format: bundleBook.format,
                      price: bundleBook.price,
                      image: bundleBook.coverImage,
                    })
                  }
                >
                  Add Bundle – ${bundleBook.price.toFixed(2)} →
                </button>
              </div>
            )}

            {/* Purchase Action Buttons */}
            <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "30px", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-gold"
                style={{ flex: 1 }}
                onClick={() =>
                  addItem({
                    id: selectedBook.id,
                    type: "book",
                    title: selectedBook.title,
                    format: selectedBook.format,
                    price: selectedBook.price,
                    image: selectedBook.coverImage,
                  })
                }
              >
                Add {selectedBook.format} to Bag – ${selectedBook.price.toFixed(2)} →
              </button>

              <a
                href="https://www.audible.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold"
                style={{ padding: "16px 22px" }}
              >
                Audible ↗
              </a>

              <Link href="/checkout" className="btn btn-burgundy" style={{ padding: "16px 26px" }}>
                Checkout 💳
              </Link>
            </div>

            {/* Retailer Links */}
            <div className="hero-retailers-block">
              <div className="retailers-label">Prefer to buy from preferred national booksellers?</div>
              <div className="retailers-list">
                {[
                  { name: "Amazon", url: "https://www.amazon.com" },
                  { name: "Barnes & Noble", url: "https://www.barnesandnoble.com" },
                  { name: "Walmart", url: "https://www.walmart.com" },
                  { name: "Apple Books", url: "https://www.apple.com/apple-books/" },
                  { name: "Audible", url: "https://www.audible.com" },
                ].map((r) => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retailer-link"
                  >
                    <ExternalLink size={14} style={{ color: "var(--color-gold)" }} />
                    {r.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 1 Reflection Section (Exact Updated Copy) */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container container-narrow">
          <div className="section-center" style={{ marginBottom: "50px" }}>
            <div className="section-tag">Beyond the Pages: My Personal Reflections</div>
            <h2 className="section-title">&quot;The Weight of Question Marks&quot;</h2>
          </div>

          <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-lg)", padding: "50px 45px", boxShadow: "var(--shadow-luxury)", position: "relative" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "3.5rem", color: "var(--color-gold)", opacity: 0.3, lineHeight: 1, position: "absolute", top: "20px", left: "24px" }}>“</div>
            <div style={{ fontFamily: "var(--font-subserif)", fontSize: "1.22rem", lineHeight: 1.95, color: "var(--color-cream)", marginTop: "20px", fontStyle: "italic" }}>
              <p style={{ marginBottom: "22px" }}>
                For months, I woke up with the same aching query replaying against my temple like a ticking clock: Should I stay, or should I go? We think that questions are harmless. We believe that by holding our lives in suspension, we are protecting ourselves from making the wrong choice.
              </p>
              <p style={{ marginBottom: "22px" }}>
                But indecision is its own quiet prison. When you live in the posture of a question mark, you curl into yourself. You tiptoe around your own calling. You ask God for answers while your hands remain tightly closed around the very thing He’s asking you to yield.
              </p>
              <p>
                It wasn’t until I sat on my couch, with the rain pouring down in the middle of summer and my Bible in my hand, that I heard the quiet whisper: Can you stop living your life with questions and start living it with exclamation? Exclamation is bold. Exclamation steps forward into the unknown with faith as its shield.
              </p>
            </div>
            <div style={{ textAlign: "right", marginTop: "30px" }}>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "2.2rem", color: "var(--color-gold-light)" }}>Tanya Harris</div>
            </div>
          </div>
        </div>
      </section>

      {/* Merchandise Section on Storefront */}
      <section className="container" style={{ padding: "100px 24px" }} id="merchandise">
        <div className="section-center" style={{ marginBottom: "50px" }}>
          <div className="section-tag">Official Merchandise</div>
          <h2 className="section-title">Apparel &amp; Keepsakes</h2>
          <p className="section-subtitle">
            Add branded T-shirts, signature pens, and bookmarks directly to your bag alongside your book order.
          </p>
        </div>

        <div className="values-grid">
          {merch.map((item) => (
            <MerchCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
