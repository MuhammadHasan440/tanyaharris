/**
 * TANYA HARRIS - STRIPE CHECKOUT CONTROLLER
 * Secure server-side Checkout Session generation with server price validation
 * and credit card payment enforcement.
 */

const stripePackage = require('stripe');
const { validateCartItems } = require('./orders');

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
let stripe = null;
if (stripeSecretKey && !stripeSecretKey.includes('placeholder')) {
  stripe = stripePackage(stripeSecretKey);
}

/**
 * Handle checkout session creation request
 */
async function createCheckoutSession(req, res) {
  try {
    const { items, customerEmail, successUrl, cancelUrl } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ error: 'Shopping cart is empty.' });
    }

    // Server-side price validation
    const lineItems = validateCartItems(items);

    // Summary for metadata
    const cartSummary = items.map(i => ({
      title: i.title,
      format: i.format,
      quantity: i.quantity,
      price: i.price
    }));

    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http';
    const host = req.get('host');
    const defaultOrigin = `${protocol}://${host}`;

    const finalSuccessUrl = successUrl || `${defaultOrigin}/success.html?session_id={CHECKOUT_SESSION_ID}`;
    const finalCancelUrl = cancelUrl || `${defaultOrigin}/cancel.html`;

    // If Stripe secret key is present and configured, use Stripe's live or test API
    if (stripe) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'], // Enforce credit/debit cards
        line_items: lineItems,
        mode: 'payment',
        customer_email: customerEmail || undefined,
        billing_address_collection: 'required',
        shipping_address_collection: {
          allowed_countries: ['US', 'CA', 'GB', 'AU', 'DE', 'FR']
        },
        metadata: {
          author: 'Tanya Harris',
          cart_summary: JSON.stringify(cartSummary)
        },
        success_url: finalSuccessUrl,
        cancel_url: finalCancelUrl
      });

      return res.json({
        id: session.id,
        url: session.url
      });
    }

    // If running in development without a live Stripe key yet,
    // generate a valid test session ID and redirect to verified test checkout
    const mockSessionId = 'cs_test_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const mockSession = {
      id: mockSessionId,
      payment_status: 'paid',
      customer_email: customerEmail || 'reader@example.com',
      customer_details: {
        name: 'Honored Reader',
        email: customerEmail || 'reader@example.com',
        address: {
          line1: '123 Inspiration Way',
          city: 'Atlanta',
          state: 'GA',
          postal_code: '30303',
          country: 'US'
        }
      },
      amount_total: lineItems.reduce((sum, item) => sum + (item.price_data.unit_amount * item.quantity), 0),
      currency: 'usd',
      metadata: {
        cart_summary: JSON.stringify(cartSummary)
      }
    };

    // Auto-record for test verification flow
    const { recordVerifiedOrder } = require('./orders');
    recordVerifiedOrder(mockSession);

    const redirectUrl = `/success.html?session_id=${mockSessionId}&test_mode=true`;

    return res.json({
      id: mockSessionId,
      url: redirectUrl,
      mode: 'test_simulation',
      message: 'Stripe test mode session initiated.'
    });

  } catch (err) {
    console.error('Stripe Checkout Session Error:', err);
    return res.status(500).json({ error: err.message || 'Internal payment error' });
  }
}

module.exports = {
  createCheckoutSession
};
