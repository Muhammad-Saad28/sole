"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const product = SOLEFRESH_CONFIG.products[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { y: 30 },
          {
            y: -30,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#333D38]/70 bg-[#09111B]/55 py-14 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Lifestyle Photography */}
          <div className="relative lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#05090E] shadow-2xl"
            >
              <Image
                src="/images/p1.jpeg"
                alt="SOLEFRESH 120 mL Shoe Deodorizing Spray studio composition"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09111B]/80 via-transparent to-transparent" />
              <div className="glass-card absolute right-3 bottom-3 left-3 rounded-2xl p-3.5 sm:right-5 sm:bottom-5 sm:left-5 sm:p-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8FBC8F] uppercase">
                  Editorial Standard
                </p>
                <p className="mt-1 font-display text-sm font-medium text-white sm:text-base">
                  Engineered for modern footwear rotation — from daily sneakers
                  to evening pairs.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
              01 · Brand Philosophy
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl">
              A NEW PERSPECTIVE ON FOOTWEAR CARE.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#B0C4B5] sm:text-lg">
              <p>
                Footwear sits at the center of personal style, yet shoe care has
                long been treated as an afterthought — hidden behind generic
                aerosols and uninspired packaging.
              </p>
              <p>
                <span className="font-semibold text-white">SOLEFRESH</span>{" "}
                changes that standard in Pakistan. Designed by{" "}
                <span className="font-semibold text-white">SOLE</span>, every
                120 mL bottle pairs a high-precision misting nozzle with a
                purpose-built deodorizing formula for effortless daily upkeep.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#333D38] pt-8">
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  120 mL
                </p>
                <p className="text-xs tracking-wider text-[#718096] uppercase">
                  Portable Capacity
                </p>
              </div>
              <div className="h-10 w-px bg-[#333D38]" />
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  Pakistan
                </p>
                <p className="text-xs tracking-wider text-[#718096] uppercase">
                  Nationwide COD
                </p>
              </div>
              <div className="h-10 w-px bg-[#333D38]" />
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold tracking-wider text-[#8FBC8F] uppercase transition-colors hover:text-[#5F7A6C]"
              >
                Read Our Story
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
