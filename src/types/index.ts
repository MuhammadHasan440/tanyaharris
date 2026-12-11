export type ShirtSize = "S" | "M" | "L" | "XL" | "XXL";

export interface BookProduct {
  id: string;
  title: string;
  subtitle?: string;
  format: string;
  description: string;
  price: number; // 0 for external-only like Audible
  coverImage: string;
  available: boolean;
  featured?: boolean;
  externalUrl?: string;
  isExternalOnly?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface MerchProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "apparel" | "keepsake" | "bundle" | string;
  image: string;
  sizes: ShirtSize[];
  requiresSize: boolean;
  stock: number;
  available: boolean;
  featured?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string;
  type: "book" | "merch";
  title: string;
  format: string; // e.g. "Deluxe Hardcover" or "Size M"
  size?: ShirtSize;
  price: number;
  image: string;
  quantity: number;
}

export type FulfillmentStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItemSummary {
  id: string;
  type: "book" | "merch";
  title: string;
  format: string;
  size?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  stripeSessionId: string;
  paymentIntentId?: string;
  paymentStatus: "paid" | "pending" | "failed" | "refunded";
  fulfillmentStatus: FulfillmentStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    line1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  orderNotes?: string;
  items: OrderItemSummary[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  eventDate?: string;
  eventLocation?: string;
  message: string;
  read: boolean;
  createdAt: string;
}
