"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { CartItem } from "@/types";

interface PromoState {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  freeShipping?: boolean;
  label: string;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  appliedPromo: PromoState | null;
  toastMessage: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string, format: string) => void;
  updateQuantity: (id: string, format: string, delta: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  showToast: (msg: string) => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  totalCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "tanya_harris_cart_v2";
const PROMO_KEY = "tanya_harris_promo_v2";
const SHIPPING_RATE = 4.99;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<PromoState | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(STORAGE_KEY);
      if (rawCart) setItems(JSON.parse(rawCart));
      const rawPromo = localStorage.getItem(PROMO_KEY);
      if (rawPromo) setAppliedPromo(JSON.parse(rawPromo));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const qty = incoming.quantity ?? 1;
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === incoming.id && i.format === incoming.format
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            id: incoming.id,
            type: incoming.type,
            title: incoming.title,
            format: incoming.format,
            size: incoming.size,
            price: Number(incoming.price),
            image: incoming.image || "/assets/images/book_mockup_3d.jpg",
            quantity: qty,
          },
        ];
      });
      setIsDrawerOpen(true);
      showToast(`Added "${incoming.title}" (${incoming.format}) to your bag!`);
    },
    [showToast]
  );

  const removeItem = useCallback((id: string, format: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.format === format))
    );
  }, []);

  const updateQuantity = useCallback(
    (id: string, format: string, delta: number) => {
      setItems((prev) =>
        prev
          .map((i) =>
            i.id === id && i.format === format
              ? { ...i, quantity: i.quantity + delta }
              : i
          )
          .filter((i) => i.quantity > 0)
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedPromo(null);
    try {
      localStorage.removeItem(PROMO_KEY);
    } catch {
      // ignore
    }
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    const clean = (code || "").trim().toUpperCase();
    if (clean === "EXCLAMATION10") {
      const promo: PromoState = {
        code: clean,
        type: "percentage",
        value: 10,
        label: "10% Off Exclamation Special",
      };
      setAppliedPromo(promo);
      localStorage.setItem(PROMO_KEY, JSON.stringify(promo));
      return { success: true, message: "Promo code applied: 10% Discount!" };
    }
    if (clean === "PURPOSE") {
      const promo: PromoState = {
        code: clean,
        type: "fixed",
        value: 5,
        freeShipping: true,
        label: "$5 Off + Free Shipping",
      };
      setAppliedPromo(promo);
      localStorage.setItem(PROMO_KEY, JSON.stringify(promo));
      return {
        success: true,
        message: "Promo code applied: $5 Off & Free Shipping!",
      };
    }
    return { success: false, message: "Invalid or expired promotional code." };
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = !appliedPromo
    ? 0
    : appliedPromo.type === "percentage"
    ? subtotal * (appliedPromo.value / 100)
    : Math.min(subtotal, appliedPromo.value);

  const hasPhysicalItems = items.some(
    (i) => i.format !== "Digital eBook" && i.format !== "eBook (Digital)"
  );
  const shipping =
    subtotal === 0
      ? 0
      : appliedPromo?.freeShipping || subtotal >= 50 || !hasPhysicalItems
      ? 0
      : SHIPPING_RATE;
  const total = subtotal === 0 ? 0 : Math.max(0, subtotal - discount + shipping);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        appliedPromo,
        toastMessage,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyPromoCode,
        showToast,
        subtotal,
        discount,
        shipping,
        total,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
