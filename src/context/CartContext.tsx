"use client";

import { addToCart } from "@/lib/api";
import type { CartItem } from "@/types/cart";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { useAuth } from "./AuthContext";

interface ToastInfo {
  title: string;
  price: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (productId: number, title: string, price: number, thumbnail: string) => Promise<void>;
  totalItems: number;
  isAdding: boolean;
  toast: ToastInfo | null;
  clearToast: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [toast, setToast] = useState<ToastInfo | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { user } = useAuth();

  const clearToast = useCallback(() => setToast(null), []);

  const addItem = async (productId: number, title: string, price: number, thumbnail: string) => {
    setIsAdding(true);
    try {
      await addToCart(user?.id ?? 1, productId);
      setItems((prev) => {
        const existing = prev.find((i) => i.id === productId);
        if (existing) {
          return prev.map((i) =>
            i.id === productId ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { id: productId, title, price, quantity: 1, thumbnail }];
      });
      if (toastTimer.current) clearTimeout(toastTimer.current);
      setToast({ title, price });
      toastTimer.current = setTimeout(() => setToast(null), 3000);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        totalItems: items.reduce((s, i) => s + i.quantity, 0),
        isAdding,
        toast,
        clearToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}