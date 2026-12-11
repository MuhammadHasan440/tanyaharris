"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, BookOpen, Music, Mic } from "lucide-react";

const EVENTS = [
  {
    id: "atlanta",
    category: "signing",
    date: "November 14, 2026",
    time: "6:30 PM EST",
    title: "Journey of the Heart VIP Launch",
    location: "Grand Hyatt Luxury Lounge · Atlanta, GA",
    desc: "An exclusive evening of hors d'oeuvres, personalized book signing, author Q&A, and intimate reading from Chapter 1.",
    image: "/assets/images/event_signing.jpg",
    objectPosition: "center 22%",
    cta: "Reserve Seat →",
    icon: <BookOpen size={20} />,
  },
  {
    id: "charlotte",
    category: "music",
    date: "December 05, 2026",
    time: "7:00 PM EST",
    title: "Faith & Healing: Acoustic Night",
    location: "Symphony Garden Hall · Charlotte, NC",
    desc: "Candlelight reflection blending soul-stirring worship, gentle acoustic chords, and Tanya’s spoken message of divine restoration.",
    image: "/assets/images/event_music.jpg",
    objectPosition: "center top",
    cta: "Get Tickets →",
    icon: <Music size={20} />,
  },
  {
    id: "dallas",
    category: "speaking",
    date: "January 18, 2027",
    time: "10:00 AM CST",
    title: "Living With Exclamation Summit",
    location: "Convention Grand Center · Dallas, TX",
    desc: "Opening keynote address for over 2,500 women leaders on breaking through indecision and anchoring identity in purpose.",
    image: "/assets/images/speaking_stage.jpg",
    objectPosition: "center 20%",
    cta: "Register Now →",
    icon: <Mic size={20} />,
  },
];

export default function EventsPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? EVENTS : EVENTS.filter((e) => e.category === filter);

  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>Tour &amp; Live Appearances</div>
          <h1 className="banner-title">Upcoming Events &amp; Signings</h1>
          <p className="banner-desc">
            Join Tanya Harris live for book signings, healing evenings, and keynote empowerment summits nationwide.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Events</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "70px 24px 100px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "46px" }}>
          {[
            { key: "all", label: "All Events" },
            { key: "signing", label: "Book Signings" },
            { key: "music", label: "Music Nights" },
            { key: "speaking", label: "Keynotes" },
          ].map((btn) => (
            <button
              key={btn.key}
              type="button"
              className={`btn btn-sm ${filter === btn.key ? "btn-gold" : "btn-outline-gold"}`}
              onClick={() => setFilter(btn.key)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="values-grid">
          {filtered.map((ev) => (
            <article key={ev.id} className="experience-card">
              <div className="experience-media">
                <img src={ev.image} alt={ev.title} className="experience-img" style={{ objectPosition: ev.objectPosition }} />
                <div className="experience-media-overlay" />
                <div className="experience-icon-badge">{ev.icon}</div>
              </div>
              <div className="experience-body">
                <div style={{ display: "flex", gap: "12px", fontSize: "0.74rem", textTransform: "uppercase", color: "var(--color-gold-light)", letterSpacing: "0.12em", marginBottom: "8px" }}>
                  <span>{ev.date}</span> · <span>{ev.time}</span>
                </div>
                <h3 className="experience-title" style={{ fontSize: "1.25rem" }}>{ev.title}</h3>
                <p style={{ fontSize: "0.82rem", color: "var(--color-gold)", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <MapPin size={14} /> {ev.location}
                </p>
                <p className="experience-desc">{ev.desc}</p>
                <Link href="/contact?inquiry=speaking" className="btn btn-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>
                  {ev.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ background: "#0B0A0E", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: "50px" }}>
            <div className="section-tag">Memories &amp; Testimonies</div>
            <h2 className="section-title">Past Gatherings Gallery</h2>
            <p className="section-subtitle">Moments of joy, revelation, and fellowship from previous book tours and national conferences.</p>
          </div>

          <div className="values-grid">
            <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--color-border-dark)" }}>
              <img src="/assets/images/event_signing.jpg" alt="Past Book Signing" style={{ width: "100%", height: "260px", objectFit: "cover", objectPosition: "center 22%" }} />
            </div>
            <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--color-border-dark)" }}>
              <img src="/assets/images/speaking_audience.jpg" alt="Past Event Audience" style={{ width: "100%", height: "260px", objectFit: "cover" }} />
            </div>
            <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--color-border-dark)" }}>
              <img src="/assets/images/community_impact.jpg" alt="Community Youth Impact" style={{ width: "100%", height: "260px", objectFit: "cover", objectPosition: "center 20%" }} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
