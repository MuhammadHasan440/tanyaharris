"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, ArrowRight, ExternalLink, Sparkles, Heart, Compass, BookOpen, Mic, Music, Users, Truck, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/components/providers/CartProvider";

export default function HomePage() {
  const { addItem, showToast } = useCart();
  const [selectedFormat, setSelectedFormat] = useState({
    format: "Deluxe Hardcover",
    price: 38.95,
    id: "book-hardcover",
    title: "Journey of the Heart: Should I Stay, or Should I Go?",
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@") || !newsletterEmail.includes(".")) {
      showToast("Please provide a valid email address.");
      return;
    }
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Unable to subscribe right now.");
        return;
      }
      setSubscribed(true);
      setNewsletterEmail("");
      showToast(
        data.emailSent
          ? "Welcome to the Inner Circle! Check your inbox for your welcome email."
          : "Welcome to the Inner Circle!"
      );
      setTimeout(() => setSubscribed(false), 4000);
    } catch {
      showToast("Network error. Please try again.");
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-floater floater-note-1">
          <Music size={34} style={{ color: "#D4AF37" }} />
        </div>
        <div className="hero-floater floater-note-2">
          <Heart size={30} style={{ color: "#F5D77D" }} />
        </div>
        <div className="hero-floater floater-sparkle">
          <Sparkles size={26} style={{ color: "#D4AF37" }} />
        </div>

        <div className="container">
          <div className="hero-grid">
            {/* Left: Portrait */}
            <motion.div
              className="hero-portrait-wrapper"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="hero-gold-frame" />
              <div className="hero-portrait-card">
                <img
                  src="/assets/images/tanya_hero_portrait.jpg"
                  alt="Tanya Harris - Award-Winning Author & Speaker"
                  className="hero-portrait-img"
                />
                <div className="hero-portrait-overlay" />
              </div>

              <div className="portrait-award-badge">
                <div className="award-badge-icon">
                  <Award size={22} />
                </div>
                <div>
                  <div className="award-badge-title">Award-Winning Author &amp; Founder</div>
                  <div className="award-badge-sub">Empowering Faith, Healing &amp; Purpose</div>
                </div>
              </div>
            </motion.div>

            {/* Right: Signature, Quote, Book & CTAs */}
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="hero-signature-wrap">
                <h1 className="hero-signature">
                  Tanya Harris<span className="hero-signature-heart">♡</span>
                </h1>
              </div>

              <div className="hero-titles-strip">
                <span>AWARD-WINNING AUTHOR</span>
                <span className="dot">✦</span>
                <span>SPEAKER</span>
                <span className="dot">✦</span>
                <span>ADVOCATE</span>
                <span className="dot">✦</span>
                <span>FOUNDER</span>
              </div>

              <div className="hero-quote-block">
                <p className="hero-quote-text">
                  &quot;Can we stop living our lives with questions and start living them with{" "}
                  <span className="hero-quote-accent">exclamation?</span>&quot;
                </p>
              </div>

              <div className="hero-book-card">
                <div className="hero-book-img-wrap">
                  <img
                    src="/assets/images/book_mockup_3d.jpg"
                    alt="Journey of the Heart Book Cover"
                    className="hero-book-img"
                  />
                </div>
                <div className="hero-book-info">
                  <span className="hero-book-badge">Featured National Release</span>
                  <h2 className="hero-book-title">Journey of the Heart</h2>
                  <p className="hero-book-sub">Should I Stay, or Should I Go?</p>
                  <div className="hero-book-price">
                    Hardcover $38.95{" "}
                    <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", fontWeight: "normal" }}>
                      (Signed Editions Available)
                    </span>
                  </div>
                </div>
              </div>

              <div className="hero-cta-group">
                <Link href="/book" className="btn btn-gold">
                  <span>GET MY BOOK</span>
                  <ArrowRight size={18} />
                </Link>
                <Link href="/about" className="btn btn-outline-gold">
                  <span>DISCOVER MY STORY</span>
                </Link>
              </div>

              <div className="hero-retailers-block">
                <div className="retailers-label">Also Available Nationwide At:</div>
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Values Strip */}
      <section className="brand-values-strip" aria-label="Core Brand Values">
        <div className="container">
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon-box">
                <Sparkles size={26} />
              </div>
              <div className="value-info">
                <h3>Faith</h3>
                <p>Unshakable conviction that guides every chapter of life through trials into triumphant grace.</p>
              </div>
            </div>

            <div className="value-card">
              <div className="value-icon-box">
                <Heart size={26} />
              </div>
              <div className="value-info">
                <h3>Healing</h3>
                <p>Restoration from deep heartbreak, emotional restoration, and finding stillness within the soul.</p>
              </div>
            </div>

            <div className="value-card">
              <div className="value-icon-box">
                <Compass size={26} />
              </div>
              <div className="value-info">
                <h3>Purpose</h3>
                <p>Stepping boldly from questioning into your God-given calling with intentional joy and exclamation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative SVG Wave */}
      <div className="wave-transition" aria-hidden="true">
        <svg className="wave-svg" viewBox="0 0 1440 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 40C320 110 580 10 900 65C1220 120 1360 40 1440 50V140H0V40Z" fill="#560D20" fillOpacity="0.5" />
          <path d="M0 65C280 130 640 40 960 90C1280 140 1380 75 1440 85V140H0V65Z" fill="#111015" />
          <circle cx="340" cy="55" r="4" fill="#D4AF37" />
          <path d="M344 55V35L364 30V50" stroke="#D4AF37" strokeWidth="1.8" />
          <circle cx="360" cy="50" r="4" fill="#D4AF37" />
          <circle cx="920" cy="62" r="3.5" fill="#F5D77D" />
          <path d="M923.5 62V46L940 42V58" stroke="#F5D77D" strokeWidth="1.5" />
          <circle cx="937" cy="58" r="3.5" fill="#F5D77D" />
        </svg>
      </div>

      {/* Featured Experiences */}
      <section className="experiences-section" id="experiences">
        <div className="container">
          <div className="section-center">
            <div className="section-tag">Transformative Encounters</div>
            <h2 className="section-title">Experiences &amp; Engagements</h2>
            <p className="section-subtitle">
              Whether through the written page, keynote stages, or community gatherings, Tanya Harris creates sacred spaces for healing, growth, and empowerment.
            </p>
          </div>

          <div className="experiences-grid">
            <article className="experience-card">
              <div className="experience-media">
                <img src="/assets/images/event_signing.jpg" alt="Book Signing Experience with Tanya Harris" className="experience-img" style={{ objectPosition: "center 22%" }} />
                <div className="experience-media-overlay" />
                <div className="experience-icon-badge"><BookOpen size={20} /></div>
              </div>
              <div className="experience-body">
                <h3 className="experience-title">Book Signing Experience</h3>
                <p className="experience-desc">
                  Intimate author meet-and-greets, personalized dedications, and soul-to-soul conversations connecting readers to their true journey.
                </p>
                <Link href="/events" className="experience-cta">
                  View Upcoming Dates <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-media">
                <img src="/assets/images/speaking_stage.jpg" alt="Tanya Harris Keynote Speaking Engagements" className="experience-img" style={{ objectPosition: "center 20%" }} />
                <div className="experience-media-overlay" />
                <div className="experience-icon-badge"><Mic size={20} /></div>
              </div>
              <div className="experience-body">
                <h3 className="experience-title">Speaking Engagements</h3>
                <p className="experience-desc">
                  High-energy keynotes, leadership summits, faith retreats, and women’s empowerment conferences that spark lasting life reinvention.
                </p>
                <Link href="/speaking" className="experience-cta">
                  Book Tanya To Speak <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-media">
                <img src="/assets/images/event_music.jpg" alt="Music Inspired Events and Healing Nights" className="experience-img" style={{ objectPosition: "center top" }} />
                <div className="experience-media-overlay" />
                <div className="experience-icon-badge"><Music size={20} /></div>
              </div>
              <div className="experience-body">
                <h3 className="experience-title">Music Inspired Events</h3>
                <p className="experience-desc">
                  Acoustic evenings blending spoken word, restorative acoustic melodies, and worship that speak directly to the weary heart.
                </p>
                <Link href="/events" className="experience-cta">
                  Discover The Nights <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-media">
                <img src="/assets/images/community_impact.jpg" alt="Community Mentorship and Advocacy" className="experience-img" style={{ objectPosition: "center 20%" }} />
                <div className="experience-media-overlay" />
                <div className="experience-icon-badge"><Users size={20} /></div>
              </div>
              <div className="experience-body">
                <h3 className="experience-title">Community Impact</h3>
                <p className="experience-desc">
                  Philanthropic mentorship circles, youth initiatives, and advocacy programs designed to elevate underrepresented voices.
                </p>
                <Link href="/be-lieve" className="experience-cta">
                  See Our Impact <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Book Showcase */}
      <section className="book-showcase-section" id="book-showcase">
        <div className="container">
          <div className="book-showcase-grid">
            <div className="book-mockup-wrapper">
              <div className="book-mockup-card">
                <img src="/assets/images/book_mockup_3d.jpg" alt="Journey of the Heart Hardcover Book" className="book-mockup-img" />
              </div>

              <div className="floating-review-bubble">
                <div className="review-stars">★★★★★</div>
                <p className="review-text">
                  &quot;This book gave me the courage to choose peace over hesitation. A masterpiece of faith and vulnerability.&quot;
                </p>
                <div className="review-author">— National Readers Circle</div>
              </div>
            </div>

            <div className="book-details-wrap">
              <div className="section-tag no-after">National Literary Feature</div>
              <h2 className="section-title">Journey of the Heart</h2>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "2.2rem", color: "var(--color-burgundy-light)", marginBottom: "16px" }}>
                Should I Stay, or Should I Go?
              </div>

              <p className="book-synopsis">
                In this deeply resonant, vulnerable, and empowering book, Tanya Harris pulls back the curtain on the pivotal crossroads every woman and seeker faces. Offering profound wisdom on faith, relationships, forgiveness, and stepping into destiny, <em>Journey of the Heart</em> is your roadmap from uncertainty to absolute clarity.
              </p>

              <div className="book-formats-list">
                {[
                  { id: "book-hardcover", name: "Hardcover (Gold Foil)", format: "Deluxe Hardcover", price: 38.95 },
                  { id: "book-paperback", name: "Paperback Edition", format: "Paperback", price: 22.95 },
                  { id: "book-ebook", name: "eBook (Instant)", format: "Digital eBook", price: 9.99 },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`format-pill${selectedFormat.id === opt.id ? " active" : ""}`}
                    onClick={() =>
                      setSelectedFormat({
                        id: opt.id,
                        format: opt.format,
                        price: opt.price,
                        title: "Journey of the Heart: Should I Stay, or Should I Go?",
                      })
                    }
                  >
                    <span className="format-name">{opt.name}</span>
                    <span className="format-price">${opt.price.toFixed(2)}</span>
                  </button>
                ))}
                <a
                  href="https://www.audible.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="format-pill"
                >
                  <span className="format-name">Audiobook</span>
                  <span className="format-price" style={{ fontSize: "0.9rem" }}>Audible ↗</span>
                </a>
              </div>

              <div className="book-actions-group">
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() =>
                    addItem({
                      id: selectedFormat.id,
                      type: "book",
                      title: selectedFormat.title,
                      format: selectedFormat.format,
                      price: selectedFormat.price,
                      image: "/assets/images/book_mockup_3d.jpg",
                    })
                  }
                >
                  Add {selectedFormat.format} to Bag – ${selectedFormat.price.toFixed(2)} →
                </button>

                <Link href="/book" className="btn btn-outline-gold">
                  View Full Book Details
                </Link>
              </div>

              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "8px" }}>
                <Truck size={16} style={{ color: "var(--color-gold)" }} />
                Fast Nationwide Dispatch · Free Shipping on Orders Over $50
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Tanya Harris */}
      <section className="container" style={{ padding: "100px 24px" }}>
        <div className="book-showcase-grid">
          <div>
            <div className="section-tag no-after">The Woman Behind The Mission</div>
            <h2 className="section-title">Walking in Grace, Speaking with Fire</h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "20px" }}>
              Tanya Harris is an author, keynote speaker, advocate, and founder dedicated to helping individuals and organizations move from self-doubt to authentic purpose. Her writings and messages have resonated with thousands across conferences, women’s ministries, and corporate gatherings.
            </p>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "30px" }}>
              Rooted in faith and tested through real-world resilience, Tanya brings warmth, emotional clarity, and unapologetic conviction to every stage she graces.
            </p>
            <div style={{ display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/about" className="btn btn-gold">Read Full Biography →</Link>
              <Link href="/speaking" className="btn btn-outline-gold">Speaking Topics</Link>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
              <img
                src="/assets/images/speaking_stage_choir.jpg"
                alt="Tanya Harris on Stage"
                style={{ width: "100%", height: "480px", objectFit: "cover", objectPosition: "center 45%" }}
              />
            </div>
            <div style={{ position: "absolute", bottom: "-20px", left: "-20px", background: "rgba(16, 15, 20, 0.95)", border: "1px solid var(--color-gold)", borderRadius: "14px", padding: "18px 24px", maxWidth: "300px", boxShadow: "var(--shadow-card)" }}>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "1.8rem", color: "var(--color-gold-light)" }}>Tanya Harris</div>
              <div style={{ fontSize: "0.74rem", color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.14em" }}>Keynote Speaker &amp; Advocate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reader Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-center">
            <div className="section-tag">Reader Reflections</div>
            <h2 className="section-title">Words From Touched Hearts</h2>
            <p className="section-subtitle">
              Heartfelt stories and reflections from readers, loved ones, and attendees whose lives were re-anchored in purpose.
            </p>
          </div>
        </div>

        <div className="testimonials-marquee" aria-label="Reader testimonials carousel">
          <div className="testimonials-marquee-track">
            {[0, 1].map((dupIndex) =>
              [
                {
                  initials: "BM",
                  name: "Bobby Lee Myles",
                  role: "",
                  paragraphs: [
                    "“On the surface, this book is just a documentation of a woman’s struggle with betrayal, the knowledge of her trust in God. Looking deeper it speaks to women of all nations, who are women of character, Grace and maturity. It teaches the life, the death and the resurrection of a strong woman whose love cannot be compromised nor destroyed.”",
                  ],
                  scripture: "",
                },
                {
                  initials: "BH",
                  name: "Dr. Brenda Harper",
                  role: "Apostle & Aunt",
                  paragraphs: [
                    "“In her book, Journey of the Heart, Tanya eloquently demonstrates extraordinary courage, resilience, and transparency as she shares how she reclaimed her personal strength in the midst of life’s challenges. Having personally witnessed her strength through her pain, I can confidently say that she is truly a trailblazer for women, inspiring them to rise above adversity, embrace their inner strength, and courageously reclaim their lives.”",
                  ],
                  scripture: "“Strength and honour are her clothing; and she shall rejoice in time to come.” — Proverbs 31:25 (KJV)",
                },
                {
                  initials: "CC",
                  name: "Carrie Collins",
                  role: "Writer & Friend",
                  paragraphs: [
                    "“Tanya is a prolific writer. She captures your attention with the honesty of her writing. I love the music interwoven in the storyline.”",
                  ],
                  scripture: "",
                },
                {
                  initials: "JM",
                  name: "Joseph and Dr. Linda Morgan",
                  role: "Proud Parents | Married 56 Years",
                  paragraphs: [
                    "“Our daughter Tanya’s story reminds us how love can cover the pain experienced by her children and parents. What courage and selflessness it takes to endure painful abuse, trust in God, and now witness Him reward her for sharing her testimony. Through God’s Word and the powerful testimony shared in her book, readers are reminded that they, too, can overcome.",
                    "Thank you, Tanya, for your unconditional love for us. We are so proud of you.”",
                  ],
                  scripture: "",
                },
                {
                  initials: "CH",
                  name: "Christine Hall",
                  role: "",
                  paragraphs: [
                    "“Tanya is such a strong and phenomenal woman. From experiencing the loss of a child to enduring an abusive marriage, her strength, resilience, and the love she has for her child are truly inspiring. Her Book Signing Experience was absolutely fantastic, and her story is a powerful testimony.”",
                  ],
                  scripture: "",
                },
              ].map((t) => (
                <div
                  key={`${dupIndex}-${t.name}`}
                  className="testimonial-card"
                  aria-hidden={dupIndex === 1 ? true : undefined}
                >
                  <div className="quote-mark">“</div>
                  <div className="testimonial-body">
                    {t.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {t.scripture && <p className="testimonial-scripture">{t.scripture}</p>}
                  </div>
                  <div className="testimonial-meta">
                    <div className="testimonial-avatar">{t.initials}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      {t.role && <div className="testimonial-role">{t.role}</div>}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="container">
          <p className="testimonials-marquee-hint">Hover over any reflection to pause &amp; read</p>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="events-preview-section">
        <div className="container">
          <div className="section-center">
            <div className="section-tag">On Tour</div>
            <h2 className="section-title">Upcoming Appearances</h2>
            <p className="section-subtitle">
              Join Tanya Harris live for book signings, healing evenings, and keynote empowerment summits.
            </p>
          </div>

          <div className="events-list">
            <div className="event-row">
              <div className="event-date-box">
                <span className="event-month">NOV</span>
                <span className="event-day">14</span>
                <span className="event-year">2026</span>
              </div>
              <div>
                <h3 className="event-title">Journey of the Heart Book Tour &amp; VIP Signing</h3>
                <div className="event-details">
                  <span className="event-detail-item"><MapPin size={14} style={{ color: "var(--color-gold)" }} /> Atlanta, GA</span>
                  <span className="event-detail-item"><Calendar size={14} style={{ color: "var(--color-gold)" }} /> 6:30 PM EST</span>
                </div>
              </div>
              <Link href="/events" className="btn btn-outline-gold btn-sm">View Details →</Link>
            </div>

            <div className="event-row">
              <div className="event-date-box">
                <span className="event-month">DEC</span>
                <span className="event-day">05</span>
                <span className="event-year">2026</span>
              </div>
              <div>
                <h3 className="event-title">Faith &amp; Healing: Acoustic Evening</h3>
                <div className="event-details">
                  <span className="event-detail-item"><MapPin size={14} style={{ color: "var(--color-gold)" }} /> Charlotte, NC</span>
                  <span className="event-detail-item"><Calendar size={14} style={{ color: "var(--color-gold)" }} /> 7:00 PM EST</span>
                </div>
              </div>
              <Link href="/events" className="btn btn-outline-gold btn-sm">View Details →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <div className="section-tag" style={{ justifyContent: "center" }}>Inner Circle</div>
            <h2 className="section-title">Stay Connected With Tanya</h2>
            <p className="section-subtitle">
              Receive monthly devotional letters from Tanya, first access to unannounced book signings, private acoustic sessions, and exclusive subscriber gifts.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-gold">
                {subscribed ? "✓ Welcome to the Inner Circle!" : "Join Inner Circle →"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
