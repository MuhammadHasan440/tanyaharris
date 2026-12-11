/**
 * TANYA HARRIS - PERSISTENT E-COMMERCE SHOPPING CART
 * LocalStorage persistence, quantity controls, cart drawer & full cart page support.
 */

class CartManager {
  constructor() {
    this.storageKey = 'tanya_harris_cart_v1';
    this.promoKey = 'tanya_harris_promo_v1';
    this.cart = this.loadCart();
    this.appliedPromo = this.loadPromo();
    this.shippingRate = 4.99; // Standard flat rate, free over $50
    this.init();
  }

  loadCart() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to parse cart data from localStorage', e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
      this.updateBadges();
      window.dispatchEvent(new CustomEvent('tanya-cart-updated', { detail: { cart: this.cart } }));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }

  loadPromo() {
    try {
      const promo = localStorage.getItem(this.promoKey);
      return promo ? JSON.parse(promo) : null;
    } catch (e) {
      return null;
    }
  }

  savePromo(promo) {
    this.appliedPromo = promo;
    if (promo) {
      localStorage.setItem(this.promoKey, JSON.stringify(promo));
    } else {
      localStorage.removeItem(this.promoKey);
    }
  }

  addItem(item) {
    // Default book product item template
    const existingIndex = this.cart.findIndex(i => i.id === item.id && i.format === item.format);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += (item.quantity || 1);
    } else {
      this.cart.push({
        id: item.id || 'book-journey-heart',
        title: item.title || 'Journey of the Heart: Should I Stay, or Should I Go?',
        author: 'Tanya Harris',
        format: item.format || 'Hardcover',
        price: parseFloat(item.price) || 29.99,
        image: item.image || 'assets/images/book_mockup_3d.jpg',
        quantity: item.quantity || 1
      });
    }

    this.saveCart();
    this.renderDrawer();
    this.openDrawer();
    this.showNotification(`Added "${item.format || 'Item'}" to your cart!`);
  }

  removeItem(id, format) {
    this.cart = this.cart.filter(item => !(item.id === id && item.format === format));
    this.saveCart();
    this.renderDrawer();
    if (document.getElementById('full-cart-container')) {
      this.renderFullCartPage();
    }
  }

  updateQuantity(id, format, delta) {
    const item = this.cart.find(i => i.id === id && i.format === format);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        this.removeItem(id, format);
        return;
      }
      this.saveCart();
      this.renderDrawer();
      if (document.getElementById('full-cart-container')) {
        this.renderFullCartPage();
      }
    }
  }

  clearCart() {
    this.cart = [];
    this.appliedPromo = null;
    localStorage.removeItem(this.promoKey);
    this.saveCart();
    this.renderDrawer();
    if (document.getElementById('full-cart-container')) {
      this.renderFullCartPage();
    }
  }

  getSubtotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getDiscount() {
    const subtotal = this.getSubtotal();
    if (!this.appliedPromo) return 0;
    if (this.appliedPromo.type === 'percentage') {
      return (subtotal * (this.appliedPromo.value / 100));
    }
    if (this.appliedPromo.type === 'fixed') {
      return Math.min(subtotal, this.appliedPromo.value);
    }
    return 0;
  }

  getShipping() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    if (this.appliedPromo && this.appliedPromo.freeShipping) return 0;
    if (subtotal >= 50) return 0; // Free shipping over $50
    // Digital only items have no shipping
    const hasPhysicalItems = this.cart.some(i => i.format !== 'eBook (Digital)' && i.format !== 'Audiobook');
    return hasPhysicalItems ? this.shippingRate : 0;
  }

  getTotal() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    const discount = this.getDiscount();
    const shipping = this.getShipping();
    return Math.max(0, subtotal - discount + shipping);
  }

  getTotalCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  applyPromoCode(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (cleanCode === 'EXCLAMATION10') {
      this.savePromo({ code: cleanCode, type: 'percentage', value: 10, label: '10% Off Exclamation Special' });
      return { success: true, message: 'Promo code applied: 10% Discount!' };
    } else if (cleanCode === 'PURPOSE') {
      this.savePromo({ code: cleanCode, type: 'fixed', value: 5, freeShipping: true, label: '$5 Off + Free Shipping' });
      return { success: true, message: 'Promo code applied: $5 Off & Free Shipping!' };
    } else {
      return { success: false, message: 'Invalid or expired promotional code.' };
    }
  }

  updateBadges() {
    const count = this.getTotalCount();
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  renderDrawer() {
    const body = document.querySelector('.cart-drawer-body');
    const footer = document.querySelector('.cart-drawer-footer');
    if (!body) return;

    if (this.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty-state">
          <svg class="cart-empty-icon" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          <h4 style="font-family: var(--font-serif); margin-bottom: 8px;">Your Shopping Bag is Empty</h4>
          <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 24px;">Discover Tanya Harris's transformative book and start your journey today.</p>
          <a href="book.html" class="btn btn-outline-gold btn-sm">Explore Book Formats</a>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    let itemsHtml = '';
    this.cart.forEach(item => {
      itemsHtml += `
        <div class="cart-item-row" data-id="${item.id}" data-format="${item.format}">
          <img src="${item.image}" alt="${item.title}" class="cart-item-thumb">
          <div class="cart-item-info">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-format">${item.format}</div>
            <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)} ($${item.price.toFixed(2)} ea)</div>
            <div class="cart-qty-ctrl">
              <button type="button" class="cart-qty-btn btn-qty-minus" aria-label="Decrease quantity" onclick="window.tanyaCart.updateQuantity('${item.id}', '${item.format}', -1)">−</button>
              <span class="cart-qty-display">${item.quantity}</span>
              <button type="button" class="cart-qty-btn btn-qty-plus" aria-label="Increase quantity" onclick="window.tanyaCart.updateQuantity('${item.id}', '${item.format}', 1)">+</button>
              <button type="button" class="cart-item-remove" onclick="window.tanyaCart.removeItem('${item.id}', '${item.format}')">Remove</button>
            </div>
          </div>
        </div>
      `;
    });

    body.innerHTML = itemsHtml;

    // Subtotal and footer calculations
    const subtotal = this.getSubtotal();
    const discount = this.getDiscount();
    const shipping = this.getShipping();
    const total = this.getTotal();

    if (footer) {
      footer.innerHTML = `
        <div class="cart-subtotal-row">
          <span class="cart-subtotal-label">Subtotal</span>
          <span class="cart-subtotal-val">$${subtotal.toFixed(2)}</span>
        </div>
        ${discount > 0 ? `
          <div class="cart-subtotal-row" style="font-size: 0.88rem; color: var(--color-gold-light);">
            <span>Promo Discount (${this.appliedPromo.label})</span>
            <span>-$${discount.toFixed(2)}</span>
          </div>
        ` : ''}
        <div class="cart-subtotal-row" style="font-size: 0.84rem; color: var(--color-text-muted); margin-bottom: 20px;">
          <span>Estimated Shipping</span>
          <span>${shipping === 0 ? '<strong style="color:#81c784;">FREE</strong>' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="cart-subtotal-row" style="border-top: 1px solid var(--color-border-dark); padding-top: 12px; margin-bottom: 22px;">
          <span style="font-weight: 700;">Order Total</span>
          <span class="cart-subtotal-val" style="color: var(--color-gold);">$${total.toFixed(2)}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <a href="checkout.html" class="btn btn-gold" style="width: 100%; text-align: center;">
            Proceed to Secure Checkout →
          </a>
          <a href="cart.html" class="btn btn-outline-gold btn-sm" style="width: 100%; text-align: center;">
            View Detailed Cart & Promo
          </a>
        </div>
        <div style="text-align: center; margin-top: 14px; font-size: 0.72rem; color: var(--color-text-muted); display: flex; align-items: center; justify-content: center; gap: 6px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          256-Bit SSL Encrypted Credit Card Checkout
        </div>
      `;
    }
  }

  renderFullCartPage() {
    const container = document.getElementById('full-cart-container');
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state" style="padding: 100px 20px;">
          <svg class="cart-empty-icon" xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          <h2 style="font-family: var(--font-serif); margin-bottom: 12px;">Your Shopping Bag is Currently Empty</h2>
          <p style="font-size: 1.05rem; color: var(--color-text-muted); max-width: 500px; margin: 0 auto 30px;">
            Experience "Journey of the Heart: Should I Stay, or Should I Go?" by Tanya Harris. Select your preferred edition to begin.
          </p>
          <a href="book.html" class="btn btn-gold">Explore All Editions & Bundles</a>
        </div>
      `;
      return;
    }

    const subtotal = this.getSubtotal();
    const discount = this.getDiscount();
    const shipping = this.getShipping();
    const total = this.getTotal();

    let tableRows = '';
    this.cart.forEach(item => {
      tableRows += `
        <tr style="border-bottom: 1px solid var(--color-border-subtle);">
          <td style="padding: 24px 16px; display: flex; align-items: center; gap: 18px;">
            <img src="${item.image}" alt="${item.title}" style="width: 75px; height: 100px; object-fit: cover; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-ivory); margin-bottom: 4px;">${item.title}</div>
              <div style="font-size: 0.76rem; color: var(--color-gold-light); letter-spacing: 0.12em; text-transform: uppercase;">Edition: ${item.format}</div>
              <button type="button" onclick="window.tanyaCart.removeItem('${item.id}', '${item.format}')" style="color: var(--color-burgundy-light); font-size: 0.8rem; text-decoration: underline; margin-top: 8px; cursor: pointer;">Remove</button>
            </div>
          </td>
          <td style="padding: 24px 16px; font-family: var(--font-serif); font-size: 1.05rem; color: var(--color-cream);">$${item.price.toFixed(2)}</td>
          <td style="padding: 24px 16px;">
            <div class="cart-qty-ctrl" style="margin: 0;">
              <button type="button" class="cart-qty-btn" onclick="window.tanyaCart.updateQuantity('${item.id}', '${item.format}', -1)">−</button>
              <span class="cart-qty-display">${item.quantity}</span>
              <button type="button" class="cart-qty-btn" onclick="window.tanyaCart.updateQuantity('${item.id}', '${item.format}', 1)">+</button>
            </div>
          </td>
          <td style="padding: 24px 16px; font-family: var(--font-serif); font-size: 1.15rem; font-weight: 700; color: var(--color-gold-light);">$${(item.price * item.quantity).toFixed(2)}</td>
        </tr>
      `;
    });

    container.innerHTML = `
      <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 40px; margin-top: 40px;" class="cart-page-grid">
        <div style="background: var(--color-bg-card); border: 1px solid var(--color-border-dark); border-radius: var(--radius-lg); padding: 30px; box-shadow: var(--shadow-card);">
          <table style="width: 100%; border-collapse: collapse; text-align: left;">
            <thead>
              <tr style="border-bottom: 1px solid var(--color-border-dark); font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.16em; color: var(--color-text-muted);">
                <th style="padding-bottom: 16px;">Item</th>
                <th style="padding-bottom: 16px;">Price</th>
                <th style="padding-bottom: 16px;">Quantity</th>
                <th style="padding-bottom: 16px;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
          <div style="margin-top: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
            <a href="book.html" class="btn btn-outline-gold btn-sm">← Continue Browsing</a>
            <button type="button" onclick="window.tanyaCart.clearCart()" style="color: var(--color-text-muted); font-size: 0.84rem; text-decoration: underline; cursor: pointer;">Clear Entire Cart</button>
          </div>
        </div>

        <div>
          <div style="background: var(--color-bg-card); border: 1px solid var(--color-border-dark); border-radius: var(--radius-lg); padding: 30px; box-shadow: var(--shadow-card); position: sticky; top: 110px;">
            <h3 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 22px; padding-bottom: 14px; border-bottom: 1px solid var(--color-border-subtle);">Order Summary</h3>
            
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 0.94rem; color: var(--color-cream);">
              <span>Subtotal (${this.getTotalCount()} items)</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>

            ${discount > 0 ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 0.94rem; color: var(--color-gold-light);">
                <span>${this.appliedPromo.label}</span>
                <span>-$${discount.toFixed(2)}</span>
              </div>
            ` : ''}

            <div style="display: flex; justify-content: space-between; margin-bottom: 18px; font-size: 0.94rem; color: var(--color-text-muted);">
              <span>Shipping & Handling</span>
              <span>${shipping === 0 ? '<strong style="color:#81c784;">FREE</strong>' : '$' + shipping.toFixed(2)}</span>
            </div>

            <!-- Promo Code Input -->
            <div style="margin: 20px 0; padding: 18px 0; border-top: 1px dashed var(--color-border-subtle); border-bottom: 1px dashed var(--color-border-subtle);">
              <label style="font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-cream); display: block; margin-bottom: 8px;">Promotional / Gift Code</label>
              <div style="display: flex; gap: 8px;">
                <input type="text" id="promo-code-input" placeholder="e.g. EXCLAMATION10" style="flex: 1; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-dark); background: rgba(0,0,0,0.4); color: #fff; font-size: 0.85rem;" value="${this.appliedPromo ? this.appliedPromo.code : ''}">
                <button type="button" class="btn btn-outline-gold btn-sm" onclick="window.tanyaCart.handlePromoSubmit()">Apply</button>
              </div>
              <div id="promo-feedback" style="margin-top: 8px; font-size: 0.78rem;"></div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 24px;">
              <span style="font-size: 1.1rem; font-weight: 700;">Total</span>
              <span style="font-family: var(--font-serif); font-size: 1.8rem; font-weight: 700; color: var(--color-gold-light);">$${total.toFixed(2)}</span>
            </div>

            <a href="checkout.html" class="btn btn-gold" style="width: 100%; text-align: center; margin-bottom: 14px;">
              Proceed to Credit Card Checkout →
            </a>

            <div style="font-size: 0.74rem; color: var(--color-text-muted); text-align: center; line-height: 1.6;">
              🔒 Guaranteed Safe & Secure Checkout with Stripe. Credit cards accepted: Visa, Mastercard, American Express, Discover.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  handlePromoSubmit() {
    const input = document.getElementById('promo-code-input');
    const feedback = document.getElementById('promo-feedback');
    if (!input || !feedback) return;

    const res = this.applyPromoCode(input.value);
    feedback.textContent = res.message;
    feedback.style.color = res.success ? '#81c784' : '#ef5350';
    if (res.success) {
      this.renderFullCartPage();
      this.renderDrawer();
    }
  }

  openDrawer() {
    const overlay = document.querySelector('.cart-drawer-overlay');
    const drawer = document.querySelector('.cart-drawer');
    if (overlay && drawer) {
      overlay.classList.add('active');
      drawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeDrawer() {
    const overlay = document.querySelector('.cart-drawer-overlay');
    const drawer = document.querySelector('.cart-drawer');
    if (overlay && drawer) {
      overlay.classList.remove('active');
      drawer.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  showNotification(message) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--grad-burgundy);
        color: #fff;
        padding: 14px 24px;
        border-radius: var(--radius-md);
        border: 1px solid var(--color-gold);
        box-shadow: 0 10px 30px rgba(0,0,0,0.6);
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 3000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        align-items: center;
        gap: 10px;
      `;
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5D77D" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${message}</span>
    `;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
    }, 3200);
  }

  init() {
    this.updateBadges();
    this.renderDrawer();

    // Event listeners
    document.addEventListener('click', (e) => {
      // Toggle button
      if (e.target.closest('.cart-toggle-btn')) {
        e.preventDefault();
        this.openDrawer();
      }
      // Close button or overlay
      if (e.target.closest('.cart-drawer-close') || e.target.classList.contains('cart-drawer-overlay')) {
        this.closeDrawer();
      }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeDrawer();
    });

    // Handle book format & merch add to cart buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-to-cart]');
      if (btn) {
        e.preventDefault();
        const sizeSelectId = btn.getAttribute('data-requires-size');
        let format = btn.getAttribute('data-product-format') || 'Hardcover';

        if (sizeSelectId) {
          const selectEl = document.getElementById(sizeSelectId);
          const selectedSize = selectEl ? selectEl.value.trim() : '';
          if (!selectedSize) {
            this.showNotification('Please select a T-shirt size (S, M, L, XL, XXL) before adding to your bag.');
            if (selectEl) {
              selectEl.focus();
              selectEl.style.borderColor = '#ef5350';
            }
            return;
          }
          if (selectEl) selectEl.style.borderColor = '';
          format = `Size ${selectedSize}`;
        }

        const id = btn.getAttribute('data-product-id') || 'book-journey-heart';
        const title = btn.getAttribute('data-product-title') || 'Journey of the Heart: Should I Stay, or Should I Go?';
        const price = parseFloat(btn.getAttribute('data-product-price') || 38.95);
        const image = btn.getAttribute('data-product-image') || 'assets/images/book_mockup_3d.jpg';

        this.addItem({ id, title, format, price, image, quantity: 1 });
      }
    });
  }
}

// Global instance
window.addEventListener('DOMContentLoaded', () => {
  window.tanyaCart = new CartManager();
  if (document.getElementById('full-cart-container')) {
    window.tanyaCart.renderFullCartPage();
  }
});
