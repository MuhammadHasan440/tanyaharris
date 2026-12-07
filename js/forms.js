/**
 * TANYA HARRIS - FORMS & INQUIRY CONTROLLER
 * Contact, Speaking Booking, and Newsletter handlers with validation & feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Newsletter Form Handler
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const email = input ? input.value.trim() : '';

      if (!email || !email.includes('@') || !email.includes('.')) {
        alert('Please provide a valid email address.');
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Subscribing...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = '✓ Welcome to the Inner Circle!';
        btn.style.background = '#2e7d32';
        btn.style.color = '#fff';
        if (input) input.value = '';

        if (window.tanyaCart) {
          window.tanyaCart.showNotification('Thank you for subscribing! Check your inbox for your gift.');
        }

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.style.color = '';
          btn.disabled = false;
        }, 4000);
      }, 900);
    });
  });

  // Speaking Booking Form Handler
  const speakingForm = document.getElementById('speaking-inquiry-form');
  if (speakingForm) {
    speakingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('speaking-form-feedback');
      const submitBtn = speakingForm.querySelector('button[type="submit"]');

      // Validation
      const name = speakingForm.querySelector('[name="fullName"]')?.value.trim();
      const org = speakingForm.querySelector('[name="organization"]')?.value.trim();
      const email = speakingForm.querySelector('[name="email"]')?.value.trim();
      const eventType = speakingForm.querySelector('[name="eventType"]')?.value;
      const date = speakingForm.querySelector('[name="eventDate"]')?.value;

      if (!name || !email || !org || !eventType) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Please fill out all required fields marked with an asterisk (*).';
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Submitting Request...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Speaking Request →';
        speakingForm.reset();

        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.innerHTML = `
            <strong>Inquiry Received!</strong> Thank you, ${name}. Tanya Harris's executive booking team will review your details for ${org} and contact you within 24-48 hours.
          `;
        }
      }, 1200);
    });
  }

  // General Contact Form Handler
  const contactForm = document.getElementById('general-contact-form');
  if (contactForm) {
    const subjectField = contactForm.querySelector('[name="subject"]');
    const params = new URLSearchParams(window.location.search);
    const inquiryParam = (params.get('inquiry') || params.get('type') || '').toLowerCase();
    if (subjectField && inquiryParam) {
      const paramMap = {
        speaking: 'Speaking Engagement / Event Booking',
        advocacy: 'Community Partnership (Be-Lieve)',
        media: 'Podcast / Media Interview',
        bulk: 'Book & Order Inquiry',
        general: 'General Inquiry'
      };
      if (paramMap[inquiryParam]) {
        subjectField.value = paramMap[inquiryParam];
      }
    }

    document.querySelectorAll('[data-select-inquiry]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const value = trigger.getAttribute('data-select-inquiry');
        if (subjectField && value) {
          subjectField.value = value;
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('contact-form-feedback');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const name = contactForm.querySelector('[name="name"]')?.value.trim();
      const email = contactForm.querySelector('[name="email"]')?.value.trim();
      const subject = contactForm.querySelector('[name="subject"]')?.value.trim();
      const message = contactForm.querySelector('[name="message"]')?.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !emailPattern.test(email) || !subject || !message) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Please provide your full name, a valid email address, a subject/type of inquiry, and your message.';
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Message...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message →';
        contactForm.reset();

        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = 'Thank you for reaching out to Tanya Harris! Your message has been received. We appreciate your interest and look forward to connecting with you.';
        }
      }, 1100);
    });
  }
});
