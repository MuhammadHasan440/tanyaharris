import React from "react";
import Link from "next/link";
import { Zap, Compass, Heart, Users } from "lucide-react";

export default function SpeakingPage() {
  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>Transformative Keynote Speaker</div>
          <h1 className="banner-title">Speaking &amp; Engagements</h1>
          <p className="banner-desc">
            Inspiring audiences worldwide to break through paralyzing doubt, cultivate spiritual resilience, and lead with bold exclamation.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Speaking</span>
          </div>
        </div>
      </section>

      {/* Speaker Intro Split Screen */}
      <section className="container" style={{ padding: "100px 24px" }}>
        <div className="book-showcase-grid">
          <div>
            <div className="section-tag no-after">Keynote Speaker &amp; Thought Leader</div>
            <h2 className="section-title">An Unforgettable Stage Presence That Sparks Transformation</h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "20px" }}>
              Tanya Harris combines the warmth of a trusted mentor, the eloquence of a seasoned author, and the spiritual authority of an unwavering faith leader. When she steps onto a platform, atmospheres shift.
            </p>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.96rem", lineHeight: 1.8, marginBottom: "30px" }}>
              Whether addressing thousands at arena conventions or guiding intimate executive and leadership retreats, Tanya delivers practical, heart-centered strategies that stay with attendees long after the applause fades.
            </p>
            <Link href="/contact?inquiry=speaking" className="btn btn-gold">
              Request Booking Availability →
            </Link>
          </div>

          <div>
            <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
              <img
                src="/assets/images/speaking_stage_choir.jpg"
                alt="Tanya Harris Keynote Presentation"
                style={{ width: "100%", height: "500px", objectFit: "cover", objectPosition: "center 45%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Speaking Topics Section */}
      <section style={{ background: "#0D0C11", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: "60px" }}>
            <div className="section-tag">Signature Keynote Presentations</div>
            <h2 className="section-title">Core Speaking Topics</h2>
            <p className="section-subtitle">Each presentation is tailored to align with your organization’s mission, theme, and audience demographics.</p>
          </div>

          <div className="form-grid-2">
            {[
              {
                icon: <Zap size={22} />,
                bg: "var(--grad-gold)",
                color: "#111",
                title: "1. Living With Exclamation: From Hesitation to Destiny",
                desc: "A stirring, high-energy keynote examining why so many gifted leaders stay trapped in the posture of a question mark. Tanya gives audiences the spiritual and psychological courage to claim their God-given voice with unapologetic conviction.",
                audience: "Best for: National Conferences, Leadership Summits, All-Hands",
              },
              {
                icon: <Compass size={22} />,
                bg: "var(--grad-burgundy)",
                color: "#fff",
                title: "2. Discernment in the Fire: Should I Stay, or Should I Go?",
                desc: "Drawing directly from her bestselling book, Tanya breaks down the four discernment gates every person must pass before releasing a relationship, closing a career door, or launching into uncharted waters.",
                audience: "Best for: Women's Retreats, Faith Ministries, Executive Transitions",
              },
              {
                icon: <Heart size={22} />,
                bg: "var(--grad-burgundy)",
                color: "#fff",
                title: "3. Faith & Emotional Restoration: Healing From The Inside Out",
                desc: "A compassionate and vulnerable deep-dive into overcoming grief, betrayal trauma, and burnout. Tanya shares practical tools for emotional sobriety and spiritual resilience that anchor the heart during stormy seasons.",
                audience: "Best for: Wellness Conventions, Faith Communities, Ministry Staff",
              },
              {
                icon: <Users size={22} />,
                bg: "var(--grad-gold)",
                color: "#111",
                title: "4. Leading with Grace: Women Empowering Communities",
                desc: "Exploring servant leadership, ethical advocacy, and philanthropic entrepreneurship. Tanya teaches how women can harness their unique empathy and resilience to spark multi-generational social impact.",
                audience: "Best for: Corporate ERGs, Non-Profit Galas, Community Founders",
              },
            ].map((topic) => (
              <div key={topic.title} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-lg)", padding: "36px 32px", boxShadow: "var(--shadow-card)" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: topic.bg, color: topic.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  {topic.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "#fff", marginBottom: "12px" }}>{topic.title}</h3>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem", lineHeight: 1.75, marginBottom: "16px" }}>{topic.desc}</p>
                <div style={{ fontSize: "0.78rem", color: "var(--color-gold-light)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{topic.audience}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
