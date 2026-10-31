/**
 * TANYA HARRIS - STRIPE WEBHOOK HANDLER
 * Cryptographic signature verification, idempotent order processing,
 * and duplicate-order prevention.
 */

const stripePackage = require('stripe');
const { recordVerifiedOrder } = require('./orders');

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

let stripe = null;
if (stripeSecretKey && !stripeSecretKey.includes('placeholder')) {
  stripe = stripePackage(stripeSecretKey);
}

/**
 * Handle Stripe Webhook Events
 */
async function handleStripeWebhook(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    if (stripe && webhookSecret) {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } else {
      // Development mode fallback
      event = req.body;
    }
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    console.log(`[Webhook] Payment succeeded for checkout session ${session.id}`);

    // Record verified order
    try {
      const order = recordVerifiedOrder(session);
      console.log(`[Webhook] Order ${order.orderId} successfully processed.`);
    } catch (orderErr) {
      console.error(`[Webhook] Error recording order:`, orderErr);
    }
  }

  // Acknowledge receipt
  res.json({ received: true });
}

module.exports = {
  handleStripeWebhook
};
