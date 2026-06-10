"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  size: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  currency: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, qty: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback<CartContextValue["addItem"]>((item, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (p) => p.slug === item.slug && p.size === item.size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback<CartContextValue["removeItem"]>(
    (slug, size) =>
      setItems((prev) =>
        prev.filter((p) => !(p.slug === slug && p.size === size))
      ),
    []
  );

  const updateQty = useCallback<CartContextValue["updateQty"]>(
    (slug, size, qty) =>
      setItems((prev) =>
        prev
          .map((p) =>
            p.slug === slug && p.size === size
              ? { ...p, qty: Math.max(0, qty) }
              : p
          )
          .filter((p) => p.qty > 0)
      ),
    []
  );

  const count = useMemo(
    () => items.reduce((n, i) => n + i.qty, 0),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((n, i) => n + i.price * i.qty, 0),
    [items]
  );
  const currency = items[0]?.currency ?? "AED";

  const value: CartContextValue = {
    items,
    count,
    subtotal,
    currency,
    isOpen,
    openCart,
    closeCart,
    addItem,
    removeItem,
    updateQty,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
