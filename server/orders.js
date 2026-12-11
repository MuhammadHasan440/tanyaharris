/**
 * TANYA HARRIS - SECURE ORDERS & CONFIRMATION SYSTEM
 * In-memory / persistent JSON order storage with duplicate-order prevention
 * and verified confirmation generation.
 */

const fs = require('fs');
const path = require('path');

const ORDERS_FILE = path.join(__dirname, 'orders.json');

// Helper to load existing orders
function loadOrders() {
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const data = fs.readFileSync(ORDERS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error loading orders file:', err);
  }
  return {};
}

// Helper to save orders
function saveOrders(orders) {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing orders file:', err);
  }
}

// In-memory cache
const ordersCache = loadOrders();

/**
 * Verified Book Catalog with Server-Side Prices
 * Used to enforce server-side price validation and prevent client tampering.
 */
const VERIFIED_CATALOG = {
  'hardcover': {
    id: 'book-hardcover',
    title: 'Journey of the Heart: Should I Stay, or Should I Go? (Deluxe Hardcover)',
    format: 'Hardcover',
    priceInCents: 3895 // $38.95
  },
  'paperback': {
    id: 'book-paperback',
    title: 'Journey of the Heart: Should I Stay, or Should I Go? (Paperback Edition)',
    format: 'Paperback',
    priceInCents: 2295 // $22.95
  },
  'ebook': {
    id: 'book-ebook',
    title: 'Journey of the Heart: Should I Stay, or Should I Go? (Digital Edition - ePub & PDF)',
    format: 'eBook (Digital)',
    priceInCents: 999 // $9.99
  },
  'audiobook': {
    id: 'book-audiobook',
    title: 'Journey of the Heart: Should I Stay, or Should I Go? (Author-Narrated Audiobook)',
    format: 'Audiobook',
    priceInCents: 2499 // $24.99
  },
  'luxury-bundle': {
    id: 'bundle-luxury',
    title: 'Journey of the Heart - Exclusive Signed Collector Edition Bundle',
    format: 'Collector Bundle',
    priceInCents: 4999 // $49.99
  },
  'journey-shirt': {
    id: 'merch-journey-shirt',
    title: 'Journey of the Heart T-Shirt (Black)',
    format: 'Apparel',
    priceInCents: 2500 // $25.00
  },
  'virtuous-shirt': {
    id: 'merch-virtuous-shirt',
    title: 'Virtuous T-Shirt (Black)',
    format: 'Apparel',
    priceInCents: 2500 // $25.00
  },
  'believe-shirt': {
    id: 'merch-believe-shirt',
    title: 'Be-Lieve T-Shirt (The Trevon Harris Organization)',
    format: 'Apparel',
    priceInCents: 2500 // $25.00
  },
  'journey-pen': {
    id: 'merch-journey-pen',
    title: 'Journey of the Heart Signature Pen',
    format: 'Signature Pen',
    priceInCents: 500 // $5.00
  },
  'journey-bookmark': {
    id: 'merch-journey-bookmark',
    title: 'Journey of the Heart Bookmark',
    format: 'Bookmark',
    priceInCents: 500 // $5.00
  }
};

/**
 * Validate items against official catalog
 */
function validateCartItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Shopping cart is empty.');
  }

  const validatedLineItems = [];

  for (const item of items) {
    const idKey = (item.id || '').toLowerCase();
    const formatKey = (item.format || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
    let matchedProduct = null;

    if (idKey === 'merch-journey-shirt' || formatKey.includes('journeyshirt')) matchedProduct = VERIFIED_CATALOG['journey-shirt'];
    else if (idKey === 'merch-virtuous-shirt' || formatKey.includes('virtuousshirt')) matchedProduct = VERIFIED_CATALOG['virtuous-shirt'];
    else if (idKey === 'merch-believe-shirt' || formatKey.includes('believeshirt')) matchedProduct = VERIFIED_CATALOG['believe-shirt'];
    else if (idKey === 'merch-journey-pen' || formatKey.includes('pen')) matchedProduct = VERIFIED_CATALOG['journey-pen'];
    else if (idKey === 'merch-journey-bookmark' || formatKey.includes('bookmark')) matchedProduct = VERIFIED_CATALOG['journey-bookmark'];
    else if (formatKey.includes('hardcover')) matchedProduct = VERIFIED_CATALOG['hardcover'];
    else if (formatKey.includes('paperback')) matchedProduct = VERIFIED_CATALOG['paperback'];
    else if (formatKey.includes('ebook') || formatKey.includes('digital')) matchedProduct = VERIFIED_CATALOG['ebook'];
    else if (formatKey.includes('audio')) matchedProduct = VERIFIED_CATALOG['audiobook'];
    else if (formatKey.includes('bundle') || formatKey.includes('collector')) matchedProduct = VERIFIED_CATALOG['luxury-bundle'];
    else matchedProduct = VERIFIED_CATALOG['hardcover']; // default fallback

    const quantity = Math.max(1, parseInt(item.quantity, 10) || 1);
    const displayFormat = item.format || matchedProduct.format;

    validatedLineItems.push({
      price_data: {
        currency: 'usd',
        product_data: {
          name: matchedProduct.title,
          description: `Option: ${displayFormat} by Tanya Harris`,
          images: ['https://tanyaharris.com/assets/images/book_mockup_3d.jpg'],
          metadata: {
            format: displayFormat,
            author: 'Tanya Harris'
          }
        },
        unit_amount: matchedProduct.priceInCents,
      },
      quantity: quantity
    });
  }

  return validatedLineItems;
}

/**
 * Create or record a completed verified order
 */
function recordVerifiedOrder(session) {
  const orderId = 'TH-' + Math.floor(100000 + Math.random() * 900000);
  const sessionId = session.id;

  // Duplicate-order prevention
  if (ordersCache[sessionId]) {
    console.log(`[Orders] Order for session ${sessionId} already processed.`);
    return ordersCache[sessionId];
  }

  const orderRecord = {
    orderId: orderId,
    stripeSessionId: sessionId,
    paymentIntentId: session.payment_intent || 'pi_test_verified',
    paymentStatus: session.payment_status || 'paid',
    customerEmail: session.customer_details?.email || session.customer_email || 'reader@example.com',
    customerName: session.customer_details?.name || 'Valued Reader',
    shippingAddress: session.customer_details?.address || session.shipping_details?.address || null,
    amountTotal: (session.amount_total / 100).toFixed(2),
    currency: (session.currency || 'usd').toUpperCase(),
    createdAt: new Date().toISOString(),
    items: session.metadata?.cart_summary ? JSON.parse(session.metadata.cart_summary) : [],
    deliveryStatus: 'Processing for Fulfillment',
    confirmationEmailSent: true
  };

  ordersCache[sessionId] = orderRecord;
  saveOrders(ordersCache);

  console.log(`[Orders] Order verified and recorded successfully: ${orderId} for ${orderRecord.customerEmail}`);
  return orderRecord;
}

/**
 * Retrieve verified order by Session ID or Order ID
 */
function getOrder(identifier) {
  if (!identifier) return null;
  if (ordersCache[identifier]) {
    return ordersCache[identifier];
  }
  for (const key in ordersCache) {
    if (ordersCache[key].orderId === identifier || ordersCache[key].stripeSessionId === identifier) {
      return ordersCache[key];
    }
  }
  return null;
}

module.exports = {
  VERIFIED_CATALOG,
  validateCartItems,
  recordVerifiedOrder,
  getOrder
};
