"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { formatPrice, SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    totalCount,
    subtotal,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const delivery = SOLEFRESH_CONFIG.shipping.deliveryCharge;
  const hasDelivery = typeof delivery === "number" && !Number.isNaN(delivery);

  return (
    <div className="relative min-h-[75vh] bg-[#0D1622]/45 py-12 sm:py-20">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#333D38] pb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
              Shopping Bag
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              YOUR CART
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold tracking-wider text-[#718096] uppercase transition-colors hover:text-white"
            >
              Clear Cart
            </button>
          )}
        </div>

        {!isHydrated ? (
          <div className="py-20 text-center text-sm text-[#B0C4B5]">
            Loading your cart...
          </div>
        ) : items.length === 0 ? (
          <div className="glass-card mx-auto mt-12 max-w-lg rounded-[2rem] p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#09111B]">
              <ShoppingBag className="h-7 w-7 text-[#718096]" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-white">
              Your cart is empty
            </h2>
            <p className="mt-3 text-sm text-[#B0C4B5]">
              Add SOLEFRESH 120 mL Shoe Deodorizing Spray to proceed with
              WhatsApp Cash on Delivery checkout.
            </p>
            <Link
              href="/products"
              className="volt-glow mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#8FBC8F] px-7 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {items.map(({ product, quantity, lineTotal }) => (
                <div
                  key={product.id}
                  className="glass-card flex flex-col gap-5 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#09111B]">
                    <Image
                      src={product.images.hero}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8FBC8F] uppercase">
                          {product.volume}
                        </span>
                        <h2 className="mt-1 font-display text-xl font-bold text-white">
                          {product.name}
                        </h2>
                        <p className="mt-1 text-xs text-[#B0C4B5]">
                          Unit Price:{" "}
                          {formatPrice(product.price, product.currency)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="rounded-xl border border-white/10 p-2 text-[#718096] transition-colors hover:border-white/25 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-xl border border-[#333D38] bg-[#09111B]/80">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-10 w-10 items-center justify-center text-[#B0C4B5] hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-8 text-center font-display text-sm font-bold text-white">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-10 w-10 items-center justify-center text-[#B0C4B5] hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] text-[#718096] uppercase">
                          Line Total
                        </p>
                        <p className="font-display text-lg font-bold text-[#8FBC8F]">
                          {lineTotal !== null
                            ? `${product.currency} ${lineTotal.toLocaleString(
                                "en-PK"
                              )}`
                            : "Price Upon Release"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Link
                href="/products"
                className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Continue Shopping
              </Link>
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="glass-card sticky top-28 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-white">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-3 border-b border-[#333D38] pb-5 text-sm">
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Items ({totalCount})</span>
                    <span className="font-medium text-white">
                      {subtotal !== null
                        ? `PKR ${subtotal.toLocaleString("en-PK")}`
                        : "To be confirmed"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Delivery</span>
                    <span className="text-right text-xs text-[#B0C4B5]">
                      {hasDelivery
                        ? delivery === 0
                          ? "Free"
                          : `PKR ${delivery.toLocaleString("en-PK")}`
                        : "Confirmed on WhatsApp"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Payment</span>
                    <span className="text-xs font-semibold text-white">
                      Cash on Delivery
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="font-display text-sm font-bold text-white uppercase">
                    Estimated Total
                  </span>
                  <span className="font-display text-xl font-bold text-[#8FBC8F]">
                    {subtotal !== null && hasDelivery
                      ? `PKR ${(subtotal + delivery).toLocaleString("en-PK")}`
                      : subtotal !== null
                      ? `PKR ${subtotal.toLocaleString("en-PK")} + Delivery`
                      : "Confirmed on WhatsApp"}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="volt-glow mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8FBC8F] px-6 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
