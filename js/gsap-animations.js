/**
 * TANYA HARRIS - GSAP & SCROLL ANIMATION SYSTEM (FAIL-SAFE)
 * Luxury micro-interactions, subtle parallax, and smooth entrance reveals.
 * Content is ALWAYS 100% visible (no opacity: 0 blocking) across all pages.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Use native GPU-accelerated smooth scrolling (avoids Lenis + CSS scroll-behavior conflict/lag)
  // If GSAP is not loaded, exit cleanly — all content is naturally visible via CSS
  if (typeof gsap === 'undefined') {
    return;
  }

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 2. Homepage Hero Entrance (Only runs on homepage where hero exists)
  const heroSignature = document.querySelector('.hero-signature');
  if (heroSignature) {
    try {
      const heroTl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.8 } });

      heroTl.from('.site-header', { y: -20, clearProps: 'all' }, 0);
      heroTl.from('.hero-portrait-card', { scale: 0.96, clearProps: 'all' }, 0.1);
      heroTl.from('.hero-signature', { scale: 0.94, clearProps: 'all' }, 0.2);
      heroTl.from('.hero-quote-block', { y: 15, clearProps: 'all' }, 0.3);
      heroTl.from('.hero-book-card', { y: 15, clearProps: 'all' }, 0.4);
      heroTl.from('.hero-cta-group .btn', { y: 10, stagger: 0.1, clearProps: 'all' }, 0.5);
    } catch (err) {
      console.warn('Hero entrance notice:', err);
    }
  }

  // 3. Subtle Scroll Glides (NEVER HIDES CONTENT - only gently lifts upward on trigger)
  if (typeof ScrollTrigger !== 'undefined') {
    try {
      // Experience Cards Glide
      if (document.querySelector('.experiences-grid')) {
        gsap.from('.experience-card', {
          scrollTrigger: {
            trigger: '.experiences-grid',
            start: 'top 95%',
            once: true
          },
          y: 24,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all'
        });
      }

      // Brand Values Strip Glide
      if (document.querySelector('.brand-values-strip')) {
        gsap.from('.value-card', {
          scrollTrigger: {
            trigger: '.brand-values-strip',
            start: 'top 95%',
            once: true
          },
          y: 20,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all'
        });
      }

      // Reader Testimonials Glide
      if (document.querySelector('.testimonials-grid')) {
        gsap.from('.testimonial-card', {
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 95%',
            once: true
          },
          y: 20,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all'
        });
      }

      // Events Rows Glide
      if (document.querySelector('.events-list')) {
        gsap.from('.event-row', {
          scrollTrigger: {
            trigger: '.events-list',
            start: 'top 95%',
            once: true
          },
          x: -20,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'all'
        });
      }

      // Refresh triggers after page and images are fully loaded
      window.addEventListener('load', () => {
        ScrollTrigger.refresh();
      });
      setTimeout(() => ScrollTrigger.refresh(), 500);
    } catch (e) {
      console.warn('ScrollTrigger notice:', e);
    }
  }

  // 4. Magnetic Buttons Micro-interaction
  try {
    const magneticButtons = document.querySelectorAll('.btn-gold, .btn-outline-gold, .cart-toggle-btn');
    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  } catch (e) {
    console.warn('Magnetic button micro-interaction notice:', e);
  }
});
