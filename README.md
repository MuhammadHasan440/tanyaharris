# Tanya Harris — Premium Bespoke Author & Speaker Website

A bespoke, luxury multi-page author platform and e-commerce experience for **Tanya Harris**, award-winning author of *"Journey of the Heart: Should I Stay, or Should I Go?"*, keynote speaker, advocate, and founder.

Built from scratch with strict adherence to high-end design aesthetics, rich gold & burgundy palettes, GSAP and Lenis animations, persistent cart, and a secure credit card payment system integrated with Stripe Checkout.

---

## 🌟 Visual Brand Identity

- **Luxury Gold**: `#D4AF37`
- **Champagne Gold**: `#F5D77D`
- **Burgundy Red**: `#8B1025`
- **Deep Wine**: `#560D20`
- **Premium Black**: `#111111` & `#0A0A0C`
- **Ivory White**: `#FFFDF8`
- **Soft Cream**: `#F8F3EA`

### Editorial Typography
- **Author Signature & Accents**: `Alex Brush` (calligraphy script)
- **Editorial Headings**: `Playfair Display` & `Cormorant Garamond`
- **Navigation & Modern Body**: `Montserrat`

---

## 🚀 Key Features

1. **Cinematic Hero Composition**:
   - Split-screen layout featuring Tanya Harris's high-fashion studio portrait on the left.
   - Oversized signature `Tanya Harris ♡` with glowing heart micro-interaction on the right.
   - The headline quote: *"Can we stop living our lives with questions and start living them with exclamation?"* featuring handwritten burgundy cursive for *"exclamation"*.
   - 3D gilded book mockup with gold embossing and award seal.
   - Dual CTAs (`GET MY BOOK →`, `DISCOVER MY STORY`) and retailer badges (Amazon, Barnes & Noble, Walmart, Apple Books, Audible).
2. **Brand Values Strip**:
   - Animated black-and-gold cards for **FAITH**, **HEALING**, and **PURPOSE**.
3. **Decorative Wave Separator**:
   - Custom SVG flowing curves adorned with musical staves and notes.
4. **4 Interactive Experience Cards**:
   - Book Signing Experience
   - Speaking Engagements
   - Music Inspired Events
   - Community Impact
5. **Full Multi-Page Suite**:
   - `index.html`: Home
   - `about.html`: Sophisticated editorial biography & mission
   - `book.html`: Dedicated book sales page with edition selector & chapter preview
   - `events.html`: Filterable event schedule with past gallery and empty states
   - `event-details.html`: Dedicated event reservation page
   - `speaking.html`: Keynote booking portfolio & comprehensive inquiry form
   - `media.html`: Media & press kit center with downloadable EPK & 1-click bio copies
   - `contact.html`: Categorized direct inquiry portal
   - `cart.html`: Dedicated shopping bag with live promo codes (`EXCLAMATION10`, `PURPOSE`)
   - `checkout.html`: Bank-grade SSL 256-bit shipping collection & Stripe handoff
   - `success.html`: Payment success page with server-verified order confirmation
   - `cancel.html`: Payment cancelled recovery page
   - `order-confirmation.html`: Printable official PDF invoice / receipt
   - `privacy.html`, `terms.html`, `shipping-returns.html`, `404.html`
6. **E-Commerce & Stripe Credit Card Checkout**:
   - Shopping bag persisted in `localStorage` across all pages.
   - Server-side price validation preventing client-side tampering.
   - Stripe Checkout Session creation with automatic fallback test sandbox mode.
   - Duplicate-order prevention and cryptographically verified webhook handler.

---

## 🛠️ Technology Stack

- **Frontend**: HTML5, Vanilla CSS3 (custom CSS variables, responsive design, modular styling), Vanilla JavaScript (ES6+).
- **Animations**: GSAP 3.12, ScrollTrigger, Lenis smooth scrolling.
- **Icons**: Lucide Icons.
- **Backend**: Node.js, Express, Stripe SDK, CORS, Dotenv.

---

## 💻 Running Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```env
PORT=3000
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 3. Start the Server
```bash
npm start
```
Visit `http://localhost:3000` in your web browser.
