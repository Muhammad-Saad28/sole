"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { formatPrice, SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#040910]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0D1622]/95 backdrop-blur-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#333D38] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8FBC8F]/30 bg-[#172638]">
                  <ShoppingBag className="h-4 w-4 text-[#8FBC8F]" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold tracking-wide text-white">
                    YOUR CART
                  </h2>
                  <p className="text-xs text-[#718096]">
                    {totalCount} {totalCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#111E2D] text-[#B0C4B5] transition-colors hover:border-[#8FBC8F]/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#111E2D]">
                    <ShoppingBag className="h-7 w-7 text-[#718096]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#B0C4B5]">
                    Add SOLEFRESH 120 mL Shoe Deodorizing Spray to begin your
                    WhatsApp order.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#8FBC8F] px-5 py-3 text-sm font-bold text-[#0D1622] transition-colors hover:bg-[#5F7A6C]"
                  >
                    Explore Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(({ product, quantity, lineTotal }) => (
                    <div
                      key={product.id}
                      className="glass-card flex gap-4 rounded-2xl p-4"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#09111B]">
                        <Image
                          src={product.images.hero}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-sm font-bold text-white">
                              {product.shortName}
                            </h3>
                            <p className="text-xs text-[#B0C4B5]">
                              {product.subtitle} · {product.volume}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-lg p-1.5 text-[#718096] transition-colors hover:bg-white/5 hover:text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-xl border border-[#333D38] bg-[#09111B]/80">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center text-[#B0C4B5] hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-semibold text-white">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center text-[#B0C4B5] hover:text-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="font-display text-sm font-bold text-[#8FBC8F]">
                              {lineTotal !== null
                                ? `${product.currency} ${lineTotal.toLocaleString(
                                    "en-PK"
                                  )}`
                                : formatPrice(product.price, product.currency)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#333D38] bg-[#09111B]/90 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-[#B0C4B5]">
                    <span>Subtotal</span>
                    <span className="font-display font-bold text-white">
                      {subtotal !== null
                        ? `PKR ${subtotal.toLocaleString("en-PK")}`
                        : "To be confirmed"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#718096]">
                    <span>Payment Method</span>
                    <span>{SOLEFRESH_CONFIG.shipping.paymentMethod}</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="flex items-center justify-center rounded-xl border border-white/15 bg-[#111E2D] px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-white/30"
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#8FBC8F] px-4 py-3 text-xs font-bold text-[#0D1622] transition-colors hover:bg-[#5F7A6C]"
                  >
                    Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
