"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Phone, Briefcase, Mail, Video, Mic, Sparkles, BookOpen, Heart, Radio, Users, Share2 } from "lucide-react";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Speaking Engagement / Event Booking",
    eventDate: "",
    eventLocation: "",
    message: "",
    website: "", // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const param = (searchParams.get("inquiry") || searchParams.get("type") || "").toLowerCase();
    const map: Record<string, string> = {
      speaking: "Speaking Engagement / Event Booking",
      advocacy: "Community Partnership (Be-Lieve)",
      media: "Podcast / Media Interview",
      bulk: "Book & Order Inquiry",
      general: "General Inquiry",
    };
    if (param && map[param]) {
      setForm((prev) => ({ ...prev, subject: map[param] }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Please check your inputs and try again." });
        setSubmitting(false);
        return;
      }

      setFeedback({
        type: "success",
        text: "Thank you for reaching out to Tanya Harris! Your message has been received. We appreciate your interest and look forward to connecting with you.",
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "Speaking Engagement / Event Booking",
        eventDate: "",
        eventLocation: "",
        message: "",
        website: "",
      });
    } catch {
      setFeedback({ type: "error", text: "Network error. Please try again shortly." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="contact-form-section"
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border-dark)",
        borderRadius: "var(--radius-lg)",
        padding: "45px 40px",
        boxShadow: "var(--shadow-luxury)",
      }}
    >
      <div className="section-tag no-after" style={{ marginBottom: "10px" }}>Contact Form</div>
      <h2 style={{ fontSize: "1.9rem", marginBottom: "10px" }}>We&apos;d Love to Hear From You!</h2>
      <p style={{ color: "var(--color-text-muted)", fontSize: "0.94rem", lineHeight: 1.7, marginBottom: "28px" }}>
        Have a question, booking request, or collaboration opportunity? Fill out the form below, and share a few details about your inquiry.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="c-name">Full Name *</label>
            <input
              id="c-name"
              type="text"
              className="form-control"
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="c-email">Email Address *</label>
            <input
              id="c-email"
              type="email"
              className="form-control"
              required
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="c-phone">Phone Number</label>
            <input
              id="c-phone"
              type="tel"
              className="form-control"
              placeholder="e.g. 619-555-0123"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="c-subject">Subject / Type of Inquiry *</label>
            <select
              id="c-subject"
              className="form-control"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            >
              <option value="Speaking Engagement / Event Booking">Speaking Engagement / Event Booking</option>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Community Partnership (Be-Lieve)">Community Partnership (Be-Lieve)</option>
              <option value="Collaboration Opportunity">Collaboration Opportunity</option>
              <option value="Podcast / Media Interview">Podcast / Media Interview</option>
              <option value="Book & Order Inquiry">Book &amp; Order Inquiry</option>
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="c-date">Event Date (Optional)</label>
            <input
              id="c-date"
              type="date"
              className="form-control"
              value={form.eventDate}
              onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="c-loc">Event Location (Optional)</label>
            <input
              id="c-loc"
              type="text"
              className="form-control"
              placeholder="City, State or Virtual"
              value={form.eventLocation}
              onChange={(e) => setForm({ ...form, eventLocation: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="c-msg">Message *</label>
          <textarea
            id="c-msg"
            className="form-control"
            rows={5}
            required
            placeholder="Share a few details about your inquiry..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-gold" style={{ width: "100%", textAlign: "center" }} disabled={submitting}>
          {submitting ? "Sending Message..." : "Send Message →"}
        </button>

        {feedback && (
          <div className={`form-feedback ${feedback.type}`} style={{ display: "block" }}>
            {feedback.text}
          </div>
        )}
      </form>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>Contact Tanya Harris</div>
          <h1 className="banner-title">Let&apos;s Connect &amp; Make an Impact</h1>
          <p className="banner-desc" style={{ maxWidth: "780px", marginBottom: "14px" }}>
            Whether you are interested in booking <strong>Tanya Harris</strong> for a speaking engagement, inviting her to your event, discussing community partnerships, or learning more about her work, she would love to hear from you.
          </p>
          <p className="banner-desc" style={{ maxWidth: "780px" }}>
            Tanya Harris is available for <strong>conferences, churches, schools, community events, podcasts, and youth programs</strong>.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Contact Tanya Harris</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "90px 24px" }}>
        <div className="book-showcase-grid" style={{ alignItems: "flex-start" }}>
          <div>
            <div className="section-tag no-after">Get In Touch</div>
            <h2 style={{ fontSize: "2.2rem", marginBottom: "16px" }}>Direct Contact Details</h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "28px" }}>
              For speaking engagements, event bookings, collaborations, interviews, and general inquiries, please contact Tanya using the information below.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "22px", marginBottom: "36px" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(212, 175, 55, 0.1)", border: "1px solid var(--color-gold)", color: "var(--color-gold-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Phone size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-gold-light)", marginBottom: "4px" }}>Personal Contact</div>
                  <a href="tel:6192491708" style={{ fontSize: "1.05rem", fontWeight: 600, color: "#fff" }}>619-249-1708</a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(212, 175, 55, 0.1)", border: "1px solid var(--color-gold)", color: "var(--color-gold-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Briefcase size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-gold-light)", marginBottom: "4px" }}>Work &amp; Professional Inquiries</div>
                  <a href="tel:6197718202" style={{ fontSize: "1.05rem", fontWeight: 600, color: "#fff" }}>619-771-8202</a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(212, 175, 55, 0.1)", border: "1px solid var(--color-gold)", color: "var(--color-gold-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--color-gold-light)", marginBottom: "4px" }}>Email Address</div>
                  <a href="mailto:[EMAIL_ADDRESS]" style={{ fontSize: "1.05rem", fontWeight: 600, color: "#fff" }}>[EMAIL_ADDRESS]</a>
                </div>
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--color-border-subtle)", paddingTop: "28px" }}>
              <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--color-gold-light)", marginBottom: "14px" }}>
                Connect on Social Media
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "22px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: "var(--color-cream-muted)" }}>
                  <Share2 size={18} style={{ color: "var(--color-gold)" }} />
                  <span><strong>Instagram:</strong> <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold-light)", textDecoration: "underline" }}>@myheart_trevon_tye</a></span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: "var(--color-cream-muted)" }}>
                  <Video size={18} style={{ color: "var(--color-gold)" }} />
                  <span><strong>TikTok:</strong> Follow Tanya through her official social media profile.</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: "var(--color-cream-muted)" }}>
                  <Video size={18} style={{ color: "var(--color-gold)" }} />
                  <span><strong>YouTube:</strong> <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>Connect through her official YouTube channel.</a></span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: "var(--color-cream-muted)" }}>
                  <Share2 size={18} style={{ color: "var(--color-gold)" }} />
                  <span><strong>Facebook:</strong> <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>Follow Tanya Harris on Facebook.</a></span>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<div style={{ color: "var(--color-text-muted)" }}>Loading contact form...</div>}>
            <ContactFormInner />
          </Suspense>
        </div>
      </section>

      {/* Speaking & Event Bookings */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: "50px" }}>
            <div className="section-tag">Speaking &amp; Event Bookings</div>
            <h2 className="section-title">Looking for an inspirational speaker for your next event?</h2>
            <p className="section-subtitle">Tanya Harris is available for:</p>
          </div>

          <div className="values-grid" style={{ marginBottom: "42px" }}>
            {[
              { icon: <Mic size={22} />, title: "Conferences" },
              { icon: <Sparkles size={22} />, title: "Churches" },
              { icon: <BookOpen size={22} />, title: "Schools" },
              { icon: <Heart size={22} />, title: "Community Events" },
              { icon: <Radio size={22} />, title: "Podcasts" },
              { icon: <Users size={22} />, title: "Youth Programs" },
            ].map((item) => (
              <div key={item.title} className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "24px 26px", borderRadius: "var(--radius-md)" }}>
                <div className="value-icon-box">{item.icon}</div>
                <div className="value-info"><h3>{item.title}</h3></div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <a href="#contact-form-section" className="btn btn-gold">
              Book Tanya for Your Next Event →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
