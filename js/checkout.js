/**
 * TANYA HARRIS - SECURE STRIPE CHECKOUT CLIENT HANDLER
 * Connects directly to backend /api/create-checkout-session,
 * collects shipping info, and redirects to Stripe's secure hosted credit card checkout.
 */

document.addEventListener('DOMContentLoaded', () => {
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutSummaryContainer = document.getElementById('checkout-order-summary');

  if (!checkoutForm || !checkoutSummaryContainer) return;

  // Render live order summary
  const renderCheckoutSummary = () => {
    if (!window.tanyaCart) return;

    const cart = window.tanyaCart.cart;
    if (cart.length === 0) {
      checkoutSummaryContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 10px;">
          <p style="color: var(--color-text-muted); margin-bottom: 20px;">Your cart is empty.</p>
          <a href="book.html" class="btn btn-outline-gold btn-sm">Return to Shop</a>
        </div>
      `;
      const submitBtn = document.getElementById('btn-submit-order');
      if (submitBtn) submitBtn.disabled = true;
      return;
    }

    let itemsHtml = '';
    cart.forEach(item => {
      itemsHtml += `
        <div style="display: flex; gap: 14px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--color-border-subtle);">
          <img src="${item.image}" alt="${item.title}" style="width: 55px; height: 75px; object-fit: cover; border-radius: 6px;">
          <div style="flex: 1;">
            <div style="font-family: var(--font-serif); font-size: 0.92rem; font-weight: 700; color: var(--color-ivory);">${item.title}</div>
            <div style="font-size: 0.74rem; color: var(--color-gold-light); text-transform: uppercase;">Qty: ${item.quantity} · ${item.format}</div>
          </div>
          <div style="font-family: var(--font-serif); font-size: 0.98rem; font-weight: 700; color: var(--color-cream);">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
      `;
    });

    const subtotal = window.tanyaCart.getSubtotal();
    const discount = window.tanyaCart.getDiscount();
    const shipping = window.tanyaCart.getShipping();
    const total = window.tanyaCart.getTotal();

    checkoutSummaryContainer.innerHTML = `
      <div style="margin-bottom: 20px;">
        ${itemsHtml}
      </div>

      <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.92rem; color: var(--color-cream-muted);">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>

      ${discount > 0 ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.92rem; color: var(--color-gold-light);">
          <span>Promo Discount</span>
          <span>-$${discount.toFixed(2)}</span>
        </div>
      ` : ''}

      <div style="display: flex; justify-content: space-between; margin-bottom: 16px; font-size: 0.92rem; color: var(--color-cream-muted);">
        <span>Shipping & Handling</span>
        <span>${shipping === 0 ? '<strong style="color:#81c784;">FREE</strong>' : '$' + shipping.toFixed(2)}</span>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: baseline; border-top: 1px solid var(--color-border-dark); padding-top: 16px; margin-top: 10px;">
        <span style="font-weight: 700; font-size: 1.1rem;">Total Amount</span>
        <span style="font-family: var(--font-serif); font-size: 1.8rem; font-weight: 700; color: var(--color-gold-light);">$${total.toFixed(2)}</span>
      </div>
    `;
  };

  // Wait a tick for cart initialization
  setTimeout(renderCheckoutSummary, 200);
  window.addEventListener('tanya-cart-updated', renderCheckoutSummary);

  // Form submission to create Stripe Checkout session
  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!window.tanyaCart || window.tanyaCart.cart.length === 0) {
      alert('Your cart is empty. Please add a book before checking out.');
      return;
    }

    const email = document.getElementById('checkout-email')?.value.trim();
    const firstName = document.getElementById('checkout-first-name')?.value.trim();
    const lastName = document.getElementById('checkout-last-name')?.value.trim();
    const address = document.getElementById('checkout-address')?.value.trim();
    const city = document.getElementById('checkout-city')?.value.trim();
    const state = document.getElementById('checkout-state')?.value.trim();
    const zip = document.getElementById('checkout-zip')?.value.trim();

    if (!email || !firstName || !lastName || !address || !city || !state || !zip) {
      alert('Please fill in all required shipping and contact details.');
      return;
    }

    const submitBtn = document.getElementById('btn-submit-order');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg style="animation: spin 1s linear infinite; width: 18px; height: 18px; margin-right: 8px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Securing Credit Card Session...
    `;

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: window.tanyaCart.cart,
          customerEmail: email,
          customerName: `${firstName} ${lastName}`,
          shippingAddress: {
            line1: address,
            city: city,
            state: state,
            postal_code: zip,
            country: 'US'
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: Failed to initiate checkout session.`);
      }

      const data = await response.json();

      if (data.url) {
        // Clear local cart now that order is securely transferred to Stripe session
        window.tanyaCart.clearCart();
        // Redirect to Stripe Checkout or test verification page
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL received from payment server.');
      }

    } catch (err) {
      console.error('Checkout error:', err);
      alert('Payment initialization failed: ' + err.message + '. Please ensure your server is running.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
});
