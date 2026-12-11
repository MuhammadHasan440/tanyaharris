"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, X, ChevronRight, Mic } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/be-lieve", label: "Be-Lieve" },
  { href: "/book", label: "Book" },
  { href: "/merch", label: "Merch" },
  { href: "/events", label: "Events" },
  { href: "/speaking", label: "Speaking" },
  { href: "/podcast", label: "Podcast", icon: true },
  { href: "/media", label: "Media" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`} id="site-header">
        <div className="container nav-container">
          <Link href="/" className="brand-logo" aria-label="Tanya Harris Home">
            <div className="brand-signature">
              <span>Tanya Harris</span>
              <span className="brand-heart">♡</span>
            </div>
            <span className="brand-subtitle">Author · Speaker · Advocate</span>
          </Link>

          <nav className="nav-menu" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${isActive ? " active" : ""}`}
                  style={
                    item.icon
                      ? { display: "inline-flex", alignItems: "center", gap: "6px" }
                      : undefined
                  }
                >
                  {item.icon && <Mic size={14} />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cart-toggle-btn"
              aria-label="Open Shopping Cart"
              onClick={openDrawer}
            >
              <ShoppingBag size={20} />
              {totalCount > 0 && (
                <span className="cart-badge" style={{ display: "flex" }}>
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="hamburger-btn"
              aria-label="Open Mobile Menu"
              onClick={() => setMobileOpen(true)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className="mobile-nav-overlay"
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          zIndex: 1040,
          opacity: mobileOpen ? 1 : 0,
          visibility: mobileOpen ? "visible" : "hidden",
          transition: "all 0.35s ease",
        }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-nav-drawer${mobileOpen ? " active" : ""}`}
        id="mobile-nav-drawer"
      >
        <div className="mobile-nav-header">
          <div className="brand-signature" style={{ fontSize: "2rem" }}>
            <span>Tanya Harris</span>
            <span className="brand-heart">♡</span>
          </div>
          <button
            type="button"
            className="mobile-nav-close"
            aria-label="Close Mobile Menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="mobile-nav-links">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-nav-link${isActive ? " active" : ""}`}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  {item.icon && <Mic size={18} />}
                  {item.label}
                </span>
                <ChevronRight size={18} />
              </Link>
            );
          })}
          <Link
            href="/cart"
            className="mobile-nav-link"
            style={{ color: "var(--color-gold-light)" }}
          >
            <span>View Cart &amp; Checkout</span>
            <ShoppingBag size={18} />
          </Link>
        </div>

        <div className="mobile-nav-footer">
          <Link
            href="/book"
            className="btn btn-gold"
            style={{ width: "100%", textAlign: "center", marginBottom: "12px" }}
          >
            Get My Book →
          </Link>
        </div>
      </div>
    </>
  );
}
