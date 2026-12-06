"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  formatPrice,
  isPriceConfigured,
  Product,
  SOLEFRESH_CONFIG,
} from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export function ProductsView({ products }: { products: Product[] }) {
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const product = products[selectedProductIndex] ?? products[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const gallery = product.images.gallery;
  const activeImage = gallery[activeImageIdx] ?? gallery[0];

  const handleAddToCart = () => {
    addItem(product.id, quantity, true);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="relative overflow-hidden bg-[#0D1622]/45 py-12 sm:py-20">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#333D38] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
              Catalogue · Pakistan
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              SOLEFRESH COLLECTION
            </h1>
          </div>
          <p className="max-w-md text-sm text-[#B0C4B5]">
            Authentic studio photography, 120 mL specification, and instant
            WhatsApp Cash on Delivery ordering.
          </p>
        </div>

        {/* Multi-product selector if additional products are added to config */}
        {products.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {products.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedProductIndex(idx);
                  setActiveImageIdx(0);
                  setQuantity(1);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                  idx === selectedProductIndex
                    ? "bg-[#8FBC8F] text-[#0D1622]"
                    : "glass-card text-[#B0C4B5] hover:text-white"
                }`}
              >
                {p.shortName} · {p.volume}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Gallery */}
          <div className="lg:col-span-6">
            <div className="glass-card overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#09111B]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage.src}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 95vw, 520px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-4 text-center text-xs text-[#B0C4B5]">
                {activeImage.caption}
              </p>

              {/* Thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((img, idx) => {
                  const active = idx === activeImageIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View gallery image ${idx + 1}`}
                      className={`relative aspect-square overflow-hidden rounded-xl border transition-all ${
                        active
                          ? "border-[#8FBC8F] ring-2 ring-[#8FBC8F]/30"
                          : "border-white/10 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Product Info & Purchase Controls */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8FBC8F] uppercase">
              {product.badge ?? product.volume}
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
              {product.name}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#B0C4B5]">
              {product.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#718096]">
              {product.editorialSummary}
            </p>

            {/* Price Card */}
            <div className="glass-card mt-7 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] text-[#718096] uppercase">
                    Price ({product.volume})
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-[#8FBC8F]">
                    {formatPrice(product.price, product.currency)}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#09111B]/80 px-3.5 py-2 text-xs text-[#B0C4B5]">
                  {SOLEFRESH_CONFIG.shipping.paymentMethod}
                </div>
              </div>
              {!isPriceConfigured(product.price) && (
                <p className="mt-3 border-t border-[#333D38] pt-3 text-xs leading-relaxed text-[#B0C4B5]">
                  Official retail price is pending final release. You can add
                  your desired quantity to your cart and confirm final pricing
                  directly via WhatsApp.
                </p>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center justify-between rounded-2xl border border-[#333D38] bg-[#09111B]/80 px-2 py-1.5 sm:w-40">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#B0C4B5] transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-base font-bold text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#B0C4B5] transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="volt-glow flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-[#8FBC8F] px-7 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            <div className="mt-4">
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8FBC8F] uppercase hover:underline"
              >
                Proceed Directly to WhatsApp Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Specifications Table */}
            <div className="mt-9">
              <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white uppercase">
                Specifications
              </h3>
              <dl className="mt-3 divide-y divide-[#333D38] rounded-2xl border border-[#333D38] bg-[#09111B]/50">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                  >
                    <dt className="text-[#718096]">{spec.label}</dt>
                    <dd className="text-right font-medium text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
                <Truck className="h-5 w-5 shrink-0 text-[#8FBC8F]" />
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Nationwide COD
                  </p>
                  <p className="text-[11px] text-[#B0C4B5]">
                    {SOLEFRESH_CONFIG.shipping.estimatedDispatch}
                  </p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#8FBC8F]" />
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    WhatsApp Confirmation
                  </p>
                  <p className="text-[11px] text-[#B0C4B5]">
                    Direct human order verification
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
