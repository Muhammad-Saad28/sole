"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export function FinalCtaSection() {
  const { addItem } = useCart();
  const product = SOLEFRESH_CONFIG.products[0];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#060B12]/55 py-14 sm:py-24 lg:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(143, 188, 143,0.14),transparent_50%)]" />

      {/* Ghosted Background Display */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 overflow-hidden text-center select-none"
      >
        <span className="font-display text-[18vw] leading-none font-bold tracking-tighter text-stroke-subtle opacity-25">
          ELEVATE
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#8FBC8F] uppercase">
              <span className="h-[1px] w-8 bg-[#8FBC8F]" />
              Ready for Your Rotation
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[0.96] font-bold tracking-tight text-white sm:mt-5 sm:text-6xl lg:text-7xl">
              ELEVATE YOUR
              <br />
              <span className="text-gradient-volt">EVERYDAY.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B0C4B5] sm:mt-6 sm:text-lg lg:mx-0">
              Step out with confidence. Add the 120 mL SOLEFRESH Shoe
              Deodorizing Spray to your cart and place your Cash on Delivery
              order directly through WhatsApp.
            </p>

            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => addItem(product.id, 1, true)}
                className="volt-glow inline-flex items-center justify-center gap-2.5 rounded-full bg-[#8FBC8F] px-8 py-4 font-display text-xs font-bold tracking-[0.14em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C] sm:text-sm"
              >
                <ShoppingBag className="h-4 w-4" />
                ADD TO CART — 120 mL
              </button>
              <Link
                href="/checkout"
                className="glass-pill inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#8FBC8F]/50 sm:text-sm"
              >
                WHATSAPP CHECKOUT
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-[2.25rem] border border-white/15 bg-[#05090E] shadow-[0_40px_100px_rgba(0,0,0,0.8)] sm:max-w-md">
              <Image
                src={product.images.lifestyle}
                alt="SOLEFRESH 120 mL on dark slate"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-contain p-4"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[2.25rem] ring-1 ring-inset ring-white/15" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
