/**
 * TANYA HARRIS - PRODUCTION SERVER & PAYMENT GATEWAY
 * Express static file server, Stripe API, webhook verification, and order status API.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { createCheckoutSession } = require('./checkout');
const { handleStripeWebhook } = require('./stripe-webhook');
const { getOrder } = require('./orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Webhook endpoint requires raw body for cryptographic signature verification
app.post('/api/webhook', express.raw({ type: 'application/json' }), handleStripeWebhook);

// Body parsing for JSON endpoints
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Payment API Routes
app.post('/api/create-checkout-session', createCheckoutSession);

// Client configuration route (publishable key only)
app.get('/api/config', (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder_key',
    merchantName: 'Tanya Harris Official Store'
  });
});

// Order status verification endpoint (for success & confirmation pages)
app.get('/api/orders/:id', (req, res) => {
  const identifier = req.params.id;
  const order = getOrder(identifier);
  if (!order) {
    return res.status(404).json({ error: 'Order not found or payment pending confirmation.' });
  }
  res.json(order);
});

// Serve static website files
app.use(express.static(path.join(__dirname, '..')));

// Fallback for html pages without extension
app.get('/:page', (req, res, next) => {
  const filePath = path.join(__dirname, '..', `${req.params.page}.html`);
  res.sendFile(filePath, (err) => {
    if (err) next();
  });
});

// Custom 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '..', '404.html'));
});

// Start listening
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`✨ Tanya Harris Author Website Server is LIVE ✨`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Stripe Mode: ${process.env.STRIPE_SECRET_KEY ? 'Active API' : 'Verified Sandbox Test Mode'}`);
  console.log(`====================================================`);
});
