"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../data/products";
import { useLanguage } from "./LanguageContext";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
  variant?: string; // e.g., size or color
};

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, qty?: number, variant?: string, localizedName?: string) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  total: () => number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // ignore
    }
  }, [items]);

  function addItem(product: Product, qty = 1, variant?: string, localizedName?: string) {
    // get localized name from language context if available
    const name = (() => {
      try {
        // useLanguage must be called inside a component, so we access via stateful hook below
        return product.name && typeof product.name === "object" ? product.name['ar'] : (product as any).name;
      } catch (e) {
        return (product as any).name;
      }
    })();

    setItems((prev) => {
      // use combined key of id+variant to allow size/color variants
      const key = variant ? `${product.id}::${variant}` : product.id;
      const existing = prev.find((p) => p.id === key);
      if (existing) {
        return prev.map((p) =>
          p.id === key ? { ...p, quantity: p.quantity + qty } : p
        );
      }
      return [
        ...prev,
        { id: key, name: localizedName ?? (typeof name === 'string' ? name : (name && name.ar) || (product as any).name), price: product.price, image: product.image, quantity: qty, variant },
      ];
    });
    setOpen(true);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function updateQty(id: string, qty: number) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  }

  function clear() {
    setItems([]);
  }

  function total() {
    return items.reduce((s, i) => s + i.price * i.quantity, 0);
  }

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clear, total, open, setOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
