import React from "react";
import Link from "next/link";
import { CheckCircle2, Award, Trophy, Shield, Sparkles, TrendingUp, Compass, Heart, Home as HomeIcon, Users, Music } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      {/* 1. Hero Section */}
      <section className="inner-page-banner">
        <div className="container">
          <div className="section-tag" style={{ justifyContent: "center" }}>About Tanya Harris</div>
          <h1 className="banner-title">Tanya Harris</h1>
          <div className="hero-titles-strip" style={{ justifyContent: "center", marginBottom: "18px" }}>
            <span>Author</span>
            <span className="dot">|</span>
            <span>Public Speaker</span>
            <span className="dot">|</span>
            <span>Advocate</span>
          </div>
          <p style={{ fontSize: "0.96rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-gold-light)", marginBottom: "16px" }}>
            Loved by God. Love God. Believe in your purpose.
          </p>
          <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)", fontStyle: "italic", color: "var(--color-ivory)", maxWidth: "760px", margin: "0 auto 22px" }}>
            &quot;Stop living with questions—start living with exclamations.&quot;
          </p>
          <p className="banner-desc" style={{ maxWidth: "780px", marginBottom: "14px" }}>
            <strong>Tanya Harris</strong> is an award-winning author, inspirational public speaker, and passionate advocate dedicated to empowering individuals through <strong>faith, healing, resilience, and purpose</strong>.
          </p>
          <p className="banner-desc" style={{ maxWidth: "780px" }}>
            Her journey is a powerful reminder that life does not have to be defined by past struggles. Through her story, she encourages people to break the silence, embrace their worth, choose themselves, and create a life filled with faith, freedom, and purpose.
          </p>
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span>About Tanya Harris</span>
          </div>
        </div>
      </section>

      {/* 2. My Story */}
      <section className="container" style={{ padding: "100px 24px" }}>
        <div className="book-showcase-grid">
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
              <img
                src="/assets/images/tanya_hero_portrait.jpg"
                alt="Tanya Harris Portrait"
                style={{ width: "100%", height: "540px", objectFit: "cover", objectPosition: "top center" }}
              />
            </div>
            <div style={{ position: "absolute", top: "-12px", left: "-12px", right: "12px", bottom: "12px", border: "1px solid var(--color-gold)", borderRadius: "24px", opacity: 0.35, pointerEvents: "none" }} />
          </div>

          <div>
            <div className="section-tag no-after">Turning Pain Into Purpose</div>
            <h2 className="section-title">My Story</h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "18px" }}>
              My story is not just about me. It is also about my two sons, <strong>Tye</strong> and <strong>Trevon</strong>, my family, and the unwavering faith in God that has carried me through some of the most difficult seasons of my life.
            </p>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "16px" }}>
              For 20 years, I was in an abusive marriage. Many people associate abuse with physical scars, but I believe some of the deepest bruises are the ones on your heart that no one can see. There came a point in my life when I realized I needed to do three things:
            </p>

            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "18px" }}>
              {[
                "Make a decision.",
                "Listen to the guidance of God.",
                "Act on it DO IT!",
              ].map((step) => (
                <li key={step} style={{ display: "flex", alignItems: "flex-start", gap: "12px", color: "var(--color-ivory)", fontSize: "0.98rem", fontWeight: 600 }}>
                  <CheckCircle2 size={18} style={{ color: "var(--color-gold)", flexShrink: 0, marginTop: "3px" }} />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <p style={{ color: "var(--color-cream-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "18px" }}>
              In doing so, I rediscovered who Tanya was. I became a stronger woman, a better mother, and a voice for others.
            </p>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "18px" }}>
              Through my personal experiences, including raising a son with autism and experiencing the heartbreaking loss of my beloved son Trevon, I found a greater purpose. Today, I stand as an advocate for domestic violence survivors, individuals with disabilities, youth empowerment, and families navigating the loss of a loved one. My journey has taught me that healing is possible, faith is powerful, and our circumstances do not have to define our future.
            </p>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "22px" }}>
              I am an award-winning author, inspirational speaker, advocate, and, most importantly, a mother and a woman of God.
            </p>

            <div style={{ borderLeft: "3px solid var(--color-gold)", paddingLeft: "20px", marginTop: "24px" }}>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", fontStyle: "italic", color: "var(--color-cream-muted)", marginBottom: "6px" }}>
                My story is still being written, but I am no longer living my life with questions.
              </p>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", fontWeight: 700, color: "var(--color-gold-light)" }}>
                I am now living in my EXCLAMATION!
              </p>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "1.8rem", color: "var(--color-burgundy-light)", marginTop: "8px" }}>Tanya Harris ♡</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. My Mission & Purpose */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="book-showcase-grid">
            <div>
              <div className="section-tag no-after">Mission &amp; Purpose</div>
              <h2 className="section-title">My Mission &amp; Purpose</h2>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "18px" }}>
                Tanya&apos;s mission is to inspire transformation through <strong>faith, education, encouragement, and empowerment</strong>.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "22px" }}>
                Through her speaking engagements, writing, advocacy, and community involvement, she seeks to:
              </p>

              <ul style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "28px" }}>
                {[
                  "Encourage individuals to overcome difficult life experiences.",
                  "Promote healing through faith and personal development.",
                  "Empower people to recognize their self-worth.",
                  "Support individuals in making positive life changes.",
                  "Inspire resilience, confidence, and emotional growth.",
                  "Encourage young people to embrace their potential.",
                  "Create opportunities for meaningful community impact.",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "12px", color: "var(--color-cream-muted)", fontSize: "0.96rem" }}>
                    <CheckCircle2 size={18} style={{ color: "var(--color-gold)", flexShrink: 0, marginTop: "3px" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderLeft: "3px solid var(--color-gold)", borderRadius: "var(--radius-md)", padding: "20px 24px" }}>
                <div style={{ fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "6px" }}>
                  Her Guiding Philosophy Is Simple
                </div>
                <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "var(--color-ivory)", lineHeight: 1.6 }}>
                  <strong>Believe in your purpose, embrace your healing, and never stop moving forward.</strong>
                </p>
              </div>
            </div>

            <div>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img
                  src="/assets/images/about_mission_flyer.jpg"
                  alt="Tanya Harris — Faith, Healing, Purpose, Empowerment, Real Change"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Founder of The Trevon Harris Organization (Be-Lieve) */}
      <section style={{ background: "#09090B", padding: "100px 0", borderBottom: "1px solid var(--color-border-dark)" }} id="advocacy">
        <div className="container">
          <div className="book-showcase-grid">
            <div>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img
                  src="/assets/images/believe_org_flyer.jpg"
                  alt="The Trevon Harris Organization (Be-Lieve)"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>

            <div>
              <div className="section-tag no-after">Youth &amp; Community Leadership</div>
              <h2 className="section-title">Founder of The Trevon Harris Organization (Be-Lieve)</h2>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "16px" }}>
                Tanya Harris is the founder of <strong>The Trevon Harris Organization</strong>, also known as <strong>Be-Lieve</strong>.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.96rem", lineHeight: 1.8, marginBottom: "16px" }}>
                The organization is dedicated to honoring her son&apos;s legacy by supporting youth through sports, education, mentorship, and community programs.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.96rem", lineHeight: 1.8, marginBottom: "26px" }}>
                The organization&apos;s philosophy is rooted in <strong>faith, hope, purpose</strong>, and the belief that every young person deserves encouragement and opportunities to succeed.
              </p>
              <Link href="/be-lieve" className="btn btn-gold">
                Explore Be-Lieve Organization →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Published Author */}
      <section className="book-showcase-section" style={{ padding: "100px 0" }}>
        <div className="container">
          <div className="book-showcase-grid">
            <div className="book-details-wrap">
              <div className="section-tag no-after">Published Author</div>
              <h2 className="section-title">Published Author – Journey of the Heart</h2>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "2.1rem", color: "var(--color-burgundy-light)", marginBottom: "18px" }}>
                Journey of the Heart: Should I Stay, or Should I Go?
              </div>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.02rem", lineHeight: 1.8, marginBottom: "16px" }}>
                This powerful book explores questions surrounding life, personal decisions, healing, and the courage to move forward.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.96rem", lineHeight: 1.8, marginBottom: "28px" }}>
                Through its message, Tanya encourages readers to stop living with unanswered questions and start embracing life with confidence, clarity, and purpose.
              </p>
              <Link href="/book" className="btn btn-gold">
                Explore the Book →
              </Link>
            </div>

            <div className="book-mockup-wrapper">
              <div className="book-mockup-card">
                <img src="/assets/images/book_mockup_3d.jpg" alt="Journey of the Heart Book Cover" className="book-mockup-img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Awards & Recognition */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: "50px" }}>
            <div className="section-tag">Literary Honors</div>
            <h2 className="section-title">Awards &amp; Recognition</h2>
            <p className="section-subtitle">
              Tanya Harris has received recognition for her literary work and contributions.
            </p>
          </div>

          <div className="form-grid-2">
            <div className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}><Award size={26} /></div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "8px" }}>
                Winner – Journey of the Heart
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "var(--color-ivory)", marginBottom: "10px" }}>
                International Impact Book Awards
              </h3>
              <p style={{ fontSize: "0.94rem", color: "var(--color-text-muted)", lineHeight: 1.7 }}>
                International Impact Book Awards recognition.
              </p>
            </div>

            <div className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}><Trophy size={26} /></div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "8px" }}>
                2026 Finalist
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "var(--color-ivory)", marginBottom: "10px" }}>
                International Impact Book Awards – Author of the Year
              </h3>
              <p style={{ fontSize: "0.94rem", color: "var(--color-text-muted)", lineHeight: 1.7 }}>
                2026 Finalist recognition celebrating her work as an author.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Speaking Topics */}
      <section className="container" style={{ padding: "100px 24px" }}>
        <div className="section-center" style={{ marginBottom: "50px" }}>
          <div className="section-tag">Keynotes &amp; Presentations</div>
          <h2 className="section-title">Speaking Topics</h2>
          <p className="section-subtitle">
            Tanya Harris is available to speak at conferences, churches, schools, community events, podcasts, and youth programs.
          </p>
        </div>

        <div className="form-grid-2">
          {[
            { icon: <Shield size={22} />, title: "Overcoming Domestic Violence" },
            { icon: <Sparkles size={22} />, title: "Healing Through Faith" },
            { icon: <TrendingUp size={22} />, title: "Resilience & Personal Growth" },
            { icon: <Compass size={22} />, title: "Turning Pain Into Purpose" },
            { icon: <Heart size={22} />, title: "Self-Worth & Choosing Yourself" },
            { icon: <HomeIcon size={22} />, title: "Parenting Through Challenges" },
            { icon: <Users size={22} />, title: "Youth Empowerment & Inclusion" },
            { icon: <Music size={22} />, title: "Music as a Tool for Healing" },
          ].map((topic) => (
            <div key={topic.title} className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "24px 28px", borderRadius: "var(--radius-md)" }}>
              <div className="value-icon-box">{topic.icon}</div>
              <div className="value-info">
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", letterSpacing: 0, textTransform: "none" }}>{topic.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Book Tanya CTA & 9. Closing */}
      <section className="newsletter-section" style={{ textAlign: "center" }}>
        <div className="container">
          <div className="newsletter-card">
            <div className="section-tag" style={{ justifyContent: "center" }}>Closing Message</div>
            <h2 className="section-title" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)" }}>
              Believe in Your Purpose
            </h2>
            <p style={{ color: "var(--color-cream-muted)", fontSize: "1.08rem", lineHeight: 1.85, marginBottom: "16px" }}>
              You are more than your past. Your story matters. Your healing matters. Your purpose matters.
            </p>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", fontStyle: "italic", color: "var(--color-gold-light)", lineHeight: 1.6, marginBottom: "24px" }}>
              Stop living with questions and start living with exclamations.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact?inquiry=speaking" className="btn btn-gold">Book Tanya for Your Event →</Link>
              <Link href="/contact" className="btn btn-outline-gold">Contact Tanya Harris</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
