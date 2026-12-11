"use client";

import React from "react";
import Link from "next/link";
import { Download, Copy } from "lucide-react";

export default function MediaPage() {
  const copyBio = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>Press &amp; Publicity</div>
          <h1 className="banner-title">Media &amp; Press Kit</h1>
          <p className="banner-desc">
            Official biographies, high-resolution photography, and press-ready assets for conference organizers, journalists, and podcast hosts.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Media</span>
          </div>
        </div>
      </section>

      {/* EPK Download Banner */}
      <section className="container" style={{ padding: "70px 24px 0" }}>
        <div style={{ background: "var(--grad-wine-gold)", border: "1px solid var(--color-gold)", borderRadius: "var(--radius-lg)", padding: "40px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "30px", flexWrap: "wrap", boxShadow: "var(--shadow-luxury)" }}>
          <div>
            <span style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--color-gold-light)", fontWeight: 700 }}>Electronic Press Kit (EPK)</span>
            <h2 style={{ fontSize: "1.8rem", margin: "4px 0 8px", color: "#fff" }}>Official Media Kit &amp; Press Package</h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "0.92rem", maxWidth: "580px" }}>
              Includes high-resolution portraits, book cover renders, and approved author biographies.
            </p>
          </div>
          <a href="/assets/images/media_author_portrait.jpg" download className="btn btn-gold">
            <Download size={18} />
            Download Press Portrait
          </a>
        </div>
      </section>

      {/* Official Biographies */}
      <section className="container" style={{ padding: "90px 24px" }}>
        <div className="section-center" style={{ marginBottom: "50px" }}>
          <div className="section-tag">Approved Press Bios</div>
          <h2 className="section-title">Official Author Biographies</h2>
          <p className="section-subtitle">Select the appropriate biography length for your conference program, podcast intro, or print article.</p>
        </div>

        <div className="values-grid">
          {[
            {
              label: "Short Bio (Intro)",
              words: "~75 Words",
              text: "Tanya Harris is an award-winning author, keynote speaker, advocate, and founder. Her bestselling book, Journey of the Heart: Should I Stay, or Should I Go?, guides readers through pivotal crossroads with unwavering faith and emotional clarity. Tanya travels nationwide inspiring individuals to stop living with questions and start living with exclamation.",
            },
            {
              label: "Executive Bio",
              words: "~180 Words",
              text: "Tanya Harris is an award-winning author, keynote speaker, advocate, and founder dedicated to spiritual empowerment, emotional healing, and leadership development. As the author of the transformative book Journey of the Heart: Should I Stay, or Should I Go?, Tanya has impacted thousands of seekers at critical junctures of discernment. Rooted in faith and tested through resilience, she blends practical wisdom with restorative spiritual insight. As a founder, she leads community mentorship initiatives that support women and youth in stepping boldly into their divine callings.",
            },
            {
              label: "Extended Bio",
              words: "~320 Words",
              text: "Tanya Harris is an award-winning author, transformational speaker, community advocate, and founder. Her bestselling literary work, Journey of the Heart: Should I Stay, or Should I Go?, represents a beacon of courage for anyone standing at the crossroads of relationships, faith, and life direction. Her keynote addresses, known for their rare blend of vulnerability, grace, and unapologetic spiritual fire, have elevated national conventions, women’s symposiums, and leadership retreats across the country. Guided by the pillars of Faith, Healing, and Purpose, Tanya leads philanthropic outreach circles mentoring the next generation.",
            },
          ].map((bio) => (
            <div key={bio.label} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "30px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--color-gold-light)", fontWeight: 700 }}>{bio.label}</span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{bio.words}</span>
              </div>
              <p style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)", lineHeight: 1.7, flex: 1, marginBottom: "20px" }}>{bio.text}</p>
              <button type="button" className="btn btn-outline-gold btn-sm" onClick={() => copyBio(bio.text, bio.label)}>
                <Copy size={14} /> Copy {bio.label}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* High-Resolution Media Downloads */}
      <section style={{ background: "#0D0C11", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: "50px" }}>
            <div className="section-tag">Press Assets</div>
            <h2 className="section-title">Official Photography &amp; Book Renders</h2>
            <p className="section-subtitle">Click to download high-resolution press-ready assets for print and digital publication.</p>
          </div>

          <div className="values-grid">
            <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
              <img src="/assets/images/media_author_portrait.jpg" alt="Author Portrait" style={{ width: "100%", height: "320px", objectFit: "cover", objectPosition: "center 15%" }} />
              <div style={{ padding: "20px" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "4px" }}>Official Author Headshot</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", marginBottom: "14px" }}>High-Res RGB / CMYK (Official Author Portrait)</p>
                <a href="/assets/images/media_author_portrait.jpg" download className="btn btn-outline-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Download Headshot ↓</a>
              </div>
            </div>

            <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
              <img src="/assets/images/book_mockup_3d.jpg" alt="Journey of the Heart Book Cover" style={{ width: "100%", height: "320px", objectFit: "contain", background: "#0B0A0E", padding: "8px" }} />
              <div style={{ padding: "20px" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "4px" }}>Journey of the Heart Book Cover</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", marginBottom: "14px" }}>High-Res Official Front Cover</p>
                <a href="/assets/images/book_mockup_3d.jpg" download className="btn btn-outline-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Download Book Cover ↓</a>
              </div>
            </div>

            <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
              <img src="/assets/images/speaking_stage.jpg" alt="Stage Keynote Photo" style={{ width: "100%", height: "320px", objectFit: "cover" }} />
              <div style={{ padding: "20px" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "4px" }}>Keynote Speaking In Action</h4>
                <p style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", marginBottom: "14px" }}>Auditorium Keynote Stage High-Res Action Shot</p>
                <a href="/assets/images/speaking_stage.jpg" download className="btn btn-outline-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Download Action Shot ↓</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
