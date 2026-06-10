"use client";

import { useCart, type CartItem } from "./CartProvider";
import { WButton } from "./ui";
import type { ReactNode } from "react";

export function AddToCartButton({
  item,
  qty = 1,
  children,
  variant = "forest",
  size = "lg",
  className,
}: {
  item: Omit<CartItem, "qty">;
  qty?: number;
  children: ReactNode;
  variant?: "forest" | "outline" | "cream" | "sage";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { addItem } = useCart();
  return (
    <WButton variant={variant} size={size} className={className} onClick={() => addItem(item, qty)}>
      {children}
    </WButton>
  );
}
