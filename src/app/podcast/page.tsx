import React from "react";
import Link from "next/link";
import { Play, PlayCircle, Headphones } from "lucide-react";

const EPISODE_URL =
  "https://zondratv.com/play/0_ljbboxio/tbs-s02e03-journey-of-the-heart-should-i-stay-or-should-i-go";

const APPLE_PODCAST_URL =
  "https://podcasts.apple.com/us/podcast/should-i-stay-or-should-i-go/id1811180785?i=1000780938920";

export default function PodcastPage() {
  return (
    <main>
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Stories, Conversations &amp; Inspiration
          </div>
          <h1 className="banner-title">PODCAST WITH TANYA HARRIS</h1>
          <p className="banner-desc" style={{ maxWidth: "780px", marginBottom: "14px" }}>
            Welcome to Tanya Harris&apos;s Podcast page, where meaningful conversations, inspiring stories, and powerful messages create opportunities for reflection and inspiration.
          </p>
          <p className="banner-desc" style={{ maxWidth: "780px" }}>
            Explore featured podcast episodes and discover conversations centered around life&apos;s journey and important questions.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>Podcast</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "90px 24px" }}>
        <div
          style={{
            background: "var(--color-bg-card)",
            border: "1px solid var(--color-border-dark)",
            borderRadius: "var(--radius-lg)",
            padding: "44px",
            boxShadow: "var(--shadow-luxury)",
            maxWidth: "960px",
            margin: "0 auto",
          }}
        >
          <div className="section-center" style={{ marginBottom: "34px" }}>
            <div className="section-tag">Featured Podcast Episode</div>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "10px" }}>
              TBS – Season 02, Episode 03
            </div>
            <h2 className="section-title" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)", marginBottom: "16px" }}>
              Journey of the Heart: Should I Stay or Should I Go?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "10px", color: "var(--color-cream-muted)" }}>
              Journey of the Heart: Should I Stay or Should I Go? is a featured episode that centers around a powerful question about life&apos;s decisions and the journey of the heart.
            </p>
            <p className="section-subtitle">
              Explore this episode and experience its message through Zondra ZTV.
            </p>
          </div>

          <a
            href={EPISODE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              position: "relative",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--color-border-dark)",
              background: "#000",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <img
              src="/assets/images/podcast_tbs_thumbnail.jpg"
              alt="The Tish Barnhardt Show — Journey of the Heart: Should I Stay or Should I Go?"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <span
              style={{
                position: "absolute",
                bottom: "18px",
                right: "18px",
                background: "rgba(10, 10, 12, 0.88)",
                border: "1px solid var(--color-gold)",
                color: "var(--color-gold-light)",
                padding: "8px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <PlayCircle size={16} />
              Watch on Zondra ZTV
            </span>
          </a>

          <div style={{ textAlign: "center", marginTop: "34px" }}>
            <a
              href={EPISODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <Play size={18} />
              WATCH PODCAST
            </a>
            <p style={{ fontSize: "0.92rem", color: "var(--color-text-muted)", marginTop: "14px" }}>
              Watch the Full Episode on Zondra ZTV.
            </p>
          </div>
        </div>

        {/* Second Featured Podcast Episode — Apple Podcasts */}
        <div
          style={{
            background: "var(--color-bg-card)",
            border: "1px solid var(--color-border-dark)",
            borderRadius: "var(--radius-lg)",
            padding: "44px",
            boxShadow: "var(--shadow-luxury)",
            maxWidth: "960px",
            margin: "48px auto 0",
          }}
        >
          <div className="book-showcase-grid" style={{ gap: "40px", alignItems: "center" }}>
            <a
              href={APPLE_PODCAST_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                position: "relative",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                border: "1px solid var(--color-border-dark)",
                background: "#000",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <img
                src="/assets/images/podcast_heal_hustle_repeat.jpg"
                alt="Heal. Hustle. Repeat. Podcast with Kiana — Should I Stay or Should I Go?"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </a>

            <div>
              <div className="section-tag no-after" style={{ marginBottom: "14px" }}>
                Featured Podcast Episode
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--color-gold)",
                  marginBottom: "10px",
                }}
              >
                Heal. Hustle. Repeat. Podcast · With Kiana
              </div>
              <h2
                className="section-title"
                style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", marginBottom: "16px" }}
              >
                Should I Stay or Should I Go?
              </h2>
              <p
                style={{
                  color: "var(--color-cream-muted)",
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  marginBottom: "14px",
                }}
              >
                Join host Kiana and Tanya Harris for an honest, empowering conversation about navigating life&apos;s crossroads, healing through faith, rebuilding after loss, and transforming pain into purpose.
              </p>
              <p
                style={{
                  color: "var(--color-text-muted)",
                  fontSize: "0.94rem",
                  lineHeight: 1.7,
                  marginBottom: "28px",
                  fontStyle: "italic",
                }}
              >
                &ldquo;Empowering women to heal &amp; create the life they deserve.&rdquo;
              </p>

              <a
                href={APPLE_PODCAST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <Headphones size={18} />
                LISTEN ON APPLE PODCASTS
              </a>
              <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", marginTop: "14px" }}>
                Available now on Apple Podcasts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-section" style={{ textAlign: "center" }}>
        <div className="container">
          <div className="newsletter-card">
            <div className="section-tag" style={{ justifyContent: "center" }}>Tanya Harris</div>
            <h2 className="section-title" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)" }}>
              Stay Connected. Stay Inspired.
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "32px", color: "var(--color-cream-muted)" }}>
              Continue following Tanya Harris for inspiring stories, meaningful conversations, upcoming appearances, and new content.
            </p>
            <Link href="/events" className="btn btn-gold">
              Explore More with Tanya Harris →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
