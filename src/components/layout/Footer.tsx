"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-info">
            <div className="brand-signature">
              <span>Tanya Harris</span>
              <span className="brand-heart">♡</span>
            </div>
            <p className="footer-desc">
              Award-winning author, speaker, advocate, and founder inspiring thousands nationwide.
            </p>
            <div className="social-links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li>
                <Link href="/" className="footer-nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-nav-link">
                  About Tanya
                </Link>
              </li>
              <li>
                <Link href="/be-lieve" className="footer-nav-link">
                  Be-Lieve
                </Link>
              </li>
              <li>
                <Link href="/book" className="footer-nav-link">
                  The Book
                </Link>
              </li>
              <li>
                <Link href="/merch" className="footer-nav-link">
                  Merch
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Media &amp; Connect</h4>
            <ul className="footer-nav-list">
              <li>
                <Link href="/events" className="footer-nav-link">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/speaking" className="footer-nav-link">
                  Speaking
                </Link>
              </li>
              <li>
                <Link href="/podcast" className="footer-nav-link">
                  Podcast
                </Link>
              </li>
              <li>
                <Link href="/media" className="footer-nav-link">
                  Media Kit
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-nav-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Official Bookstore</h4>
            <p
              style={{
                fontSize: "0.84rem",
                color: "var(--color-text-muted)",
                marginBottom: "14px",
              }}
            >
              Order signed editions &amp; official merchandise directly from the author.
            </p>
            <Link
              href="/book"
              className="btn btn-outline-gold btn-sm"
              style={{ width: "100%", textAlign: "center" }}
            >
              Order Your Copy
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Tanya Harris. All Rights Reserved.</div>
          <div className="footer-legal-links">
            <Link href="/privacy" className="footer-nav-link">
              Privacy Policy
            </Link>
            <Link href="/terms" className="footer-nav-link">
              Terms
            </Link>
            <Link href="/shipping-returns" className="footer-nav-link">
              Shipping &amp; Returns
            </Link>
            <Link href="/admin" className="footer-nav-link">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
