"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatPrice, SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();
  const product = SOLEFRESH_CONFIG.products[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bottleY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#060B12]/45 pt-6 pb-14 sm:pt-12 sm:pb-24 lg:flex lg:min-h-[calc(100vh-88px)] lg:items-center lg:pt-8 lg:pb-20"
    >
      {/* Hero Background Image */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#060B12]/55" />
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(143, 188, 143,0.16),transparent_48%),radial-gradient(circle_at_20%_80%,rgba(23,38,56,0.75),transparent_55%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center select-none"
      >
        <span className="font-display text-[22vw] leading-none font-bold tracking-tighter text-stroke-subtle opacity-35">
          SOLEFRESH
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          <motion.div
            style={{ y: textY }}
            className="relative z-10 text-center lg:col-span-6 lg:text-left xl:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase sm:text-xs sm:tracking-[0.28em]"
            >
              <span className="h-[1px] w-6 bg-[#8FBC8F] sm:w-8" />
              SOLE · Pakistan Release
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-display text-[2.65rem] leading-[0.94] font-bold tracking-[-0.03em] text-white sm:mt-5 sm:text-7xl lg:text-[5.8rem] xl:text-[6.4rem]"
            >
              FRESHNESS.
              <br />
              <span className="text-gradient-volt">REDEFINED.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#B0C4B5] sm:mt-6 sm:text-lg lg:mx-0"
            >
              Meet the next generation of footwear freshness. Experience{" "}
              <span className="font-semibold text-white">SOLEFRESH</span> — a
              120 mL matte-black atomizer crafted for Pakistan&apos;s daily
              footwear rotation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/products"
                className="volt-glow group inline-flex items-center justify-center gap-3 rounded-full bg-[#8FBC8F] px-8 py-4 font-display text-xs font-bold tracking-[0.16em] text-[#0D1622] uppercase transition-all duration-300 hover:bg-[#5F7A6C] sm:text-sm"
              >
                EXPLORE PRODUCTS
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => addItem(product.id, 1, true)}
                className="glass-pill inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display text-xs font-bold tracking-[0.16em] text-white uppercase transition-all duration-300 hover:border-[#8FBC8F]/50 hover:bg-[#172638]/80 sm:text-sm"
              >
                <ShoppingBag className="h-4 w-4 text-[#8FBC8F]" />
                SHOP NOW
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] tracking-[0.14em] text-[#718096] uppercase sm:mt-10 sm:gap-x-6 sm:text-xs sm:tracking-[0.16em] lg:justify-start"
            >
              <span>120 mL Fine-Mist Spray</span>
              <span className="h-1 w-1 rounded-full bg-[#333D38]" />
              <span>Cash on Delivery</span>
              <span className="h-1 w-1 rounded-full bg-[#333D38]" />
              <span className="text-[#8FBC8F]">
                {formatPrice(product.price, product.currency)}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: bottleY }}
            className="relative flex items-center justify-center lg:col-span-6 xl:col-span-5"
          >
            <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#8FBC8F]/15 sm:h-[460px] sm:w-[460px]" />
            <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-[#8FBC8F]/16 blur-[90px] sm:h-[360px] sm:w-[360px]" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
              }}
              className="relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[420px]"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[2.25rem]">
                <Image
                  src="/images/p3.jpeg"
                  alt="SOLEFRESH 120 mL Shoe Deodorizing Spray"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
                />

                <div className="glass-card absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                  <div>
                    <p className="font-display text-xs font-bold tracking-wider text-white uppercase">
                      {product.shortName} · {product.volume}
                    </p>
                    <p className="text-[11px] text-[#8FBC8F]">
                      {formatPrice(product.price, product.currency)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addItem(product.id, 1, true)}
                    className="rounded-xl bg-[#8FBC8F] px-3.5 py-2 font-display text-[11px] font-bold tracking-wider text-[#0D1622] uppercase transition-colors hover:bg-[#5F7A6C]"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
