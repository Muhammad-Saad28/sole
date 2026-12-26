"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { formatPrice, SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export function ProductShowcaseSection() {
  const product = SOLEFRESH_CONFIG.products[0];
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product.id, 1, true);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section
      id="meet-solefresh"
      className="relative overflow-hidden bg-[#0D1622]/45 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-1/2 right-0 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#8FBC8F]/7 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Dramatic Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2.25rem] border border-white/15 bg-[#05090E] shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
              <Image
                src={product.images.hero}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 92vw, 440px"
                className="object-contain p-4 transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[2.25rem] ring-1 ring-inset ring-white/15" />
            </div>
          </motion.div>

          {/* Right: Editorial Spec & Purchase Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#8FBC8F] uppercase">
              <span className="h-[1px] w-8 bg-[#8FBC8F]" />
              Signature Edition · {product.volume}
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[0.98] font-bold tracking-tight text-white sm:text-6xl">
              MEET SOLEFRESH.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B0C4B5] sm:text-lg">
              {product.description}
            </p>

            {/* Clean Architectural Spec Row (No boxy cards) */}
            <div className="mt-8 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#718096] uppercase">
                  Volume
                </p>
                <p className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                  120 mL
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#718096] uppercase">
                  Price
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#8FBC8F] sm:text-xl">
                  {formatPrice(product.price, product.currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#718096] uppercase">
                  Payment
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                  COD (PK)
                </p>
              </div>
            </div>

            {product.price === null && (
              <p className="mt-4 text-xs text-[#718096]">
                Official PKR pricing is being finalized. Add to cart now and
                confirm launch pricing directly on WhatsApp.
              </p>
            )}

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                className="volt-glow inline-flex items-center justify-center gap-2.5 rounded-full bg-[#8FBC8F] px-8 py-4 font-display text-xs font-bold tracking-[0.14em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C] sm:text-sm"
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

              <Link
                href="/products"
                className="glass-pill inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#8FBC8F]/45 sm:text-sm"
              >
                View Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
