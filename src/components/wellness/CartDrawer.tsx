"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./CartProvider";
import { CloseIcon, PlusIcon, MinusIcon } from "./icons";
import { WButton } from "./ui";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, currency, updateQty, removeItem, count } =
    useCart();

  const FREE_SHIP = 250;
  const remaining = Math.max(0, FREE_SHIP - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-forest-deep/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-[420px] flex-col bg-oat text-taupe shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-taupe/10">
              <h2 className="serif-display text-xl">Your cart ({count})</h2>
              <button onClick={closeCart} aria-label="Close cart" className="p-1 hover:opacity-60">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Free-ship progress */}
            {items.length > 0 && (
              <div className="px-6 pt-4">
                <p className="text-[12px] text-taupe-soft">
                  {remaining > 0
                    ? `You're ${currency} ${remaining} away from free delivery`
                    : "🎉 You've unlocked free delivery"}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-oat-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-forest-deep transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="serif-display text-lg">Your cart is empty</p>
                  <p className="mt-2 text-sm text-taupe-soft">Add a ritual to get started.</p>
                  <WButton variant="forest" size="md" className="mt-6" onClick={closeCart}>
                    Continue shopping
                  </WButton>
                </div>
              ) : (
                <ul className="flex flex-col gap-5">
                  {items.map((item) => (
                    <li key={item.slug + item.size} className="flex gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-oat-200">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="h-full w-full object-contain p-1.5" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <p className="font-medium text-[15px] leading-tight">{item.name}</p>
                          <button
                            onClick={() => removeItem(item.slug, item.size)}
                            className="text-taupe-soft hover:text-taupe text-xs"
                            aria-label="Remove"
                          >
                            <CloseIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[12px] text-taupe-soft">{item.size}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-taupe/20">
                            <button
                              onClick={() => updateQty(item.slug, item.size, item.qty - 1)}
                              className="grid h-8 w-8 place-items-center hover:opacity-60"
                              aria-label="Decrease"
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.slug, item.size, item.qty + 1)}
                              className="grid h-8 w-8 place-items-center hover:opacity-60"
                              aria-label="Increase"
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-medium text-[15px]">
                            {item.currency} {item.price * item.qty}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-taupe/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-taupe-soft">Subtotal</span>
                  <span className="serif-display text-xl">
                    {currency} {subtotal}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-taupe-soft">
                  Shipping &amp; taxes calculated at checkout.
                </p>
                <WButton variant="forest" size="lg" className="mt-4 w-full" onClick={closeCart}>
                  Checkout
                </WButton>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
