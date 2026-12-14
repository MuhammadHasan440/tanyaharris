import React from "react";
import Link from "next/link";
import { Users, Handshake, Heart, Calendar, HeartHandshake, Gift } from "lucide-react";

export default function BeLievePage() {
  return (
    <main>
      {/* Section 1: Hero */}
      <section className="inner-page-banner" style={{ padding: "150px 0 90px" }}>
        <div className="container">
          <div className="book-showcase-grid" style={{ textAlign: "left" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", background: "#fff", border: "2px solid var(--color-gold)", borderRadius: "16px", padding: "10px 16px", marginBottom: "22px", boxShadow: "var(--shadow-gold)" }}>
                <img src="/assets/images/believe_logo.jpg" alt="Be-Lieve — The Trevon Harris Organization Logo" style={{ width: "190px", height: "auto", display: "block" }} />
              </div>

              <div className="section-tag no-after">The Trevon Harris Organization</div>
              <h1 className="banner-title" style={{ marginBottom: "10px" }}>BE-LIEVE</h1>
              <div style={{ fontFamily: "var(--font-script)", fontSize: "clamp(2rem, 3.6vw, 2.8rem)", color: "var(--color-gold-light)", marginBottom: "12px" }}>
                Prayer, Play, and Purpose
              </div>
              <p style={{ fontSize: "0.92rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "18px" }}>
                Loved by God. Love God. Believe in Your Purpose.
              </p>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, maxWidth: "620px", marginBottom: "28px" }}>
                Offering resources, connection, and encouragement to help families stay afloat and thrive. Community engagement. Hosting events that bring families, schools, and communities together.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <a href="#get-involved" className="btn btn-gold">Get Involved →</a>
                <a href="#programs" className="btn btn-outline-gold">Explore Programs</a>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img src="/assets/images/trevon_basketball_flyer.jpg" alt="Trevon Harris 3-on-3 Basketball Tournament — A Celebration of Life" style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <div style={{ position: "absolute", top: "-12px", left: "-12px", right: "12px", bottom: "12px", border: "1px solid var(--color-gold)", borderRadius: "24px", opacity: 0.35, pointerEvents: "none" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Mission */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="book-showcase-grid">
            <div>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img src="/assets/images/believe_org_flyer.jpg" alt="Be-Lieve Official Overview" style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
            </div>

            <div>
              <div className="section-tag no-after">Our Mission</div>
              <h2 className="section-title">Building Stronger Youth. Stronger Families. Stronger Communities.</h2>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "18px" }}>
                At <strong>The Trevon Harris Organization (Be-Lieve)</strong>, our mission is rooted in <strong>Prayer, Play, and Purpose</strong>—empowering young people, supporting families, and strengthening neighborhoods through purposeful action.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "26px" }}>
                Through dedicated mentorship, essential family resources, genuine connection, and engaging community activities, we walk alongside youth and parents so every household has the encouragement and opportunity to thrive.
              </p>

              <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderLeft: "3px solid var(--color-gold)", borderRadius: "var(--radius-md)", padding: "20px 24px" }}>
                <div style={{ fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "6px" }}>Our Message</div>
                <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "var(--color-ivory)" }}>
                  Loved by God. Love God. Believe in Your Purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Programs */}
      <section className="container" style={{ padding: "100px 24px" }} id="programs">
        <div className="section-center" style={{ marginBottom: "54px" }}>
          <div className="section-tag">Core Initiatives</div>
          <h2 className="section-title">Our Programs</h2>
          <p className="section-subtitle">
            Four foundational pillars driving lasting impact for youth, families, schools, and communities.
          </p>
        </div>

        <div className="form-grid-2">
          {[
            { icon: <Users size={24} />, title: "1. Youth Mentorship", desc: "Empowering young people through mentorship, guidance, and positive role models who encourage confidence, personal growth, and purposeful living." },
            { icon: <Handshake size={24} />, title: "2. Community Engagement", desc: "Creating opportunities for connection, teamwork, and service that uplift our communities and strengthen the bonds between families and schools." },
            { icon: <Heart size={24} />, title: "3. Family Support", desc: "Providing resources, connection, and encouragement to help families stay afloat, stay strong, and thrive together through every season." },
            { icon: <Calendar size={24} />, title: "4. Events That Bring Us Together", desc: "Hosting events, tournaments, sports programs, and community gatherings that inspire joy, unity, and positive engagement for all ages." },
          ].map((p) => (
            <div key={p.title} className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}>{p.icon}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "var(--color-gold-light)", marginBottom: "10px", letterSpacing: 0, textTransform: "none" }}>{p.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", lineHeight: 1.75 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Meet Our Founder */}
      <section style={{ background: "#0E0D12", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }}>
        <div className="container">
          <div className="book-showcase-grid">
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--color-border-dark)", boxShadow: "var(--shadow-luxury)" }}>
                <img src="/assets/images/tanya_hero_portrait.jpg" alt="Tanya Harris — Founder and President" style={{ width: "100%", height: "540px", objectFit: "cover", objectPosition: "top center" }} />
              </div>
            </div>

            <div>
              <div className="section-tag no-after">Meet Our Founder</div>
              <h2 className="section-title" style={{ marginBottom: "8px" }}>Tanya Harris</h2>
              <div style={{ fontSize: "0.86rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: "24px" }}>
                Founder / President
              </div>
              <p style={{ color: "var(--color-cream-muted)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "18px" }}>
                <strong>Tanya Harris</strong> is a devoted mother, award-winning author, and visionary leader. She founded the organization in honor of her son, Trevon, transforming loss into purpose through faith and resilience.
              </p>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.98rem", lineHeight: 1.85, marginBottom: "28px" }}>
                As Founder and President, Tanya provides the vision, builds partnerships, and ensures every initiative reflects faith, love, and purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Community Activities */}
      <section className="container" style={{ padding: "100px 24px" }}>
        <div className="section-center" style={{ marginBottom: "54px" }}>
          <div className="section-tag">In Action</div>
          <h2 className="section-title">Community Activities</h2>
        </div>

        <div className="values-grid">
          <article className="experience-card">
            <div className="experience-media" style={{ height: "250px" }}>
              <img src="/assets/images/community_impact.jpg" alt="Youth and Mentorship Activities" className="experience-img" style={{ objectPosition: "center 20%" }} />
              <div className="experience-media-overlay" />
            </div>
            <div className="experience-body">
              <h3 className="experience-title" style={{ fontSize: "1.2rem" }}>Youth &amp; Mentorship Activities</h3>
              <p className="experience-desc" style={{ marginBottom: 0 }}>Connecting with young people directly, encouraging their potential, and building positive mentorship relationships.</p>
            </div>
          </article>

          <article className="experience-card">
            <div className="experience-media" style={{ height: "250px" }}>
              <img src="/assets/images/believe_youth_backpack.jpg" alt="Sports, Tournaments and Family Events" className="experience-img" style={{ objectPosition: "center 20%" }} />
              <div className="experience-media-overlay" />
            </div>
            <div className="experience-body">
              <h3 className="experience-title" style={{ fontSize: "1.2rem" }}>Sports, Tournaments &amp; Family Events</h3>
              <p className="experience-desc" style={{ marginBottom: 0 }}>Community youth programs, back-to-school giveaways, and sports events bringing families and neighborhoods together.</p>
            </div>
          </article>

          <article className="experience-card">
            <div className="experience-media" style={{ height: "250px" }}>
              <img src="/assets/images/believe_members_volunteers.jpg" alt="Organization Members and Volunteers" className="experience-img" style={{ objectPosition: "center 15%" }} />
              <div className="experience-media-overlay" />
            </div>
            <div className="experience-body">
              <h3 className="experience-title" style={{ fontSize: "1.2rem" }}>Organization Members &amp; Volunteers</h3>
              <p className="experience-desc" style={{ marginBottom: 0 }}>Dedicated Be-Lieve leaders, volunteers, and community supporters working hand-in-hand in service and purpose.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Section 6: Get Involved */}
      <section style={{ background: "#0B0A0E", padding: "100px 0", borderTop: "1px solid var(--color-border-dark)", borderBottom: "1px solid var(--color-border-dark)" }} id="get-involved">
        <div className="container">
          <div className="section-center" style={{ marginBottom: "54px" }}>
            <div className="section-tag">Make a Difference</div>
            <h2 className="section-title">Get Involved</h2>
          </div>

          <div className="values-grid" style={{ marginBottom: "42px" }}>
            <div className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}><HeartHandshake size={24} /></div>
              <h3 style={{ fontSize: "1.3rem", color: "var(--color-gold-light)", marginBottom: "8px" }}>VOLUNTEER</h3>
              <p style={{ fontSize: "0.96rem", color: "var(--color-cream-muted)", marginBottom: "22px", flex: 1 }}>Be part of the change.</p>
              <Link href="/contact?type=advocacy" className="btn btn-outline-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Volunteer With Us →</Link>
            </div>

            <div className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}><Users size={24} /></div>
              <h3 style={{ fontSize: "1.3rem", color: "var(--color-gold-light)", marginBottom: "8px" }}>PARTNER</h3>
              <p style={{ fontSize: "0.96rem", color: "var(--color-cream-muted)", marginBottom: "22px", flex: 1 }}>Together we can do more.</p>
              <Link href="/contact?type=advocacy" className="btn btn-outline-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Partner With Us →</Link>
            </div>

            <div className="value-card" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", padding: "34px", borderRadius: "var(--radius-lg)", flexDirection: "column", alignItems: "flex-start" }}>
              <div className="value-icon-box" style={{ marginBottom: "18px" }}><Gift size={24} /></div>
              <h3 style={{ fontSize: "1.3rem", color: "var(--color-gold-light)", marginBottom: "8px" }}>DONATE</h3>
              <p style={{ fontSize: "0.96rem", color: "var(--color-cream-muted)", marginBottom: "22px", flex: 1 }}>Your support makes a difference.</p>
              <Link href="/contact?type=advocacy" className="btn btn-gold btn-sm" style={{ width: "100%", textAlign: "center" }}>Support Our Mission →</Link>
            </div>
          </div>

          <div style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-dark)", borderRadius: "var(--radius-md)", padding: "24px 30px", display: "flex", justifyContent: "center", alignItems: "center", gap: "32px", flexWrap: "wrap", textAlign: "center" }}>
            <div style={{ fontSize: "0.92rem", color: "var(--color-cream-muted)" }}>
              <strong style={{ color: "var(--color-gold-light)" }}>Professional Inquiries:</strong>{" "}
              <a href="tel:6197718202" style={{ color: "var(--color-ivory)", textDecoration: "underline" }}>619-771-8202</a>
            </div>
            <div style={{ fontSize: "0.92rem", color: "var(--color-cream-muted)" }}>
              <strong style={{ color: "var(--color-gold-light)" }}>Personal Contact:</strong>{" "}
              <a href="tel:6192491708" style={{ color: "var(--color-ivory)", textDecoration: "underline" }}>619-249-1708</a>
            </div>
            <div style={{ fontSize: "0.92rem", color: "var(--color-cream-muted)" }}>
              <strong style={{ color: "var(--color-gold-light)" }}>Email:</strong>{" "}
              <a href="mailto:mrstaharris@gmail.com" style={{ color: "var(--color-ivory)", textDecoration: "underline" }}>mrstaharris@gmail.com</a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Scripture */}
      <section className="container" style={{ padding: "90px 24px" }}>
        <div style={{ background: "var(--grad-wine-gold)", border: "1px solid var(--color-gold)", borderRadius: "var(--radius-lg)", padding: "54px 36px", textAlign: "center", boxShadow: "var(--shadow-luxury)", maxWidth: "920px", margin: "0 auto" }}>
          <div className="section-tag" style={{ justifyContent: "center", marginBottom: "18px" }}>Scripture Foundation</div>
          <blockquote style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.35rem, 2.6vw, 1.95rem)", fontStyle: "italic", color: "var(--color-ivory)", lineHeight: 1.55, marginBottom: "18px" }}>
            &quot;For I know the plans I have for you,&quot; declares the Lord, &quot;plans to prosper you and not to harm you, plans to give you hope and a future.&quot;
          </blockquote>
          <div style={{ fontSize: "0.95rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-gold-light)" }}>
            Jeremiah 29:11
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA */}
      <section className="newsletter-section" style={{ textAlign: "center" }}>
        <div className="container">
          <div className="newsletter-card">
            <div className="section-tag" style={{ justifyContent: "center" }}>Be-Lieve · Prayer, Play, and Purpose</div>
            <h2 className="section-title" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)" }}>
              Together, We Can Build a Stronger Future.
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "32px", color: "var(--color-cream-muted)" }}>
              Join our mission to empower youth, strengthen families, and uplift communities.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact?type=advocacy" className="btn btn-gold">Volunteer With Us →</Link>
              <Link href="/contact?type=advocacy" className="btn btn-outline-gold">Partner With Us</Link>
              <Link href="/contact?type=advocacy" className="btn btn-burgundy">Support Our Mission</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
