"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

const VERIFIED_STANDARD_SLIDES = [
  {
    id: "verified-only",
    badge: "Verified Review Policy",
    title: "Real Feedback From Real Wearers.",
    body: "We never publish fabricated testimonials. Verified customer reviews from buyers across Lahore, Karachi, Islamabad, and beyond are added here as orders are delivered.",
    meta: "SOLEFRESH Pakistan · Authentic Community",
  },
  {
    id: "whatsapp-feedback",
    badge: "Direct Concierge",
    title: "Share Your SOLEFRESH Experience.",
    body: "Ordered a 120 mL bottle? Reply directly on our official WhatsApp thread or reach out via our Contact page to share how SOLEFRESH performs in your daily rotation.",
    meta: "Cash on Delivery · Direct Support",
  },
  {
    id: "launch-cohort",
    badge: "Launch Edition",
    title: "Built for Pakistan's Footwear Culture.",
    body: "From daily commuters and gym athletes to sneaker collectors, SOLEFRESH 120 mL is crafted to keep every pair fresh in warm, humid conditions.",
    meta: "120 mL Shoe Deodorizing Spray",
  },
];

export function ExperienceSliderSection() {
  const testimonials = SOLEFRESH_CONFIG.testimonials;
  const hasRealTestimonials = testimonials.length > 0;
  const totalSlides = hasRealTestimonials
    ? testimonials.length
    : VERIFIED_STANDARD_SLIDES.length;

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + totalSlides) % totalSlides);
  const next = () => setIndex((i) => (i + 1) % totalSlides);

  return (
    <section className="relative border-t border-[#333D38]/70 bg-[#111E2D]/35 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
            06 · Community Voices
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            EXPERIENCE SOLEFRESH.
          </h2>
        </motion.div>

        <div className="mt-12 glass-card relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div className="flex items-center justify-between gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 text-[#8FBC8F]">
              <MessageSquareQuote className="h-5 w-5" />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#09111B]/70 text-[#B0C4B5] transition-colors hover:border-[#8FBC8F]/40 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#09111B]/70 text-[#B0C4B5] transition-colors hover:border-[#8FBC8F]/40 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 min-h-[170px]">
            <AnimatePresence mode="wait">
              {hasRealTestimonials ? (
                <motion.div
                  key={testimonials[index].id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-lg leading-relaxed text-white sm:text-2xl">
                    &ldquo;{testimonials[index].quote}&rdquo;
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-display font-bold text-[#8FBC8F]">
                      {testimonials[index].author}
                    </span>
                    <span className="text-[#718096]">·</span>
                    <span className="text-[#B0C4B5]">
                      {testimonials[index].city}
                    </span>
                    <span className="text-[#718096]">·</span>
                    <span className="text-[#718096]">
                      {testimonials[index].footwearType}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={VERIFIED_STANDARD_SLIDES[index].id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-block rounded-full border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#8FBC8F] uppercase">
                    {VERIFIED_STANDARD_SLIDES[index].badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {VERIFIED_STANDARD_SLIDES[index].title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B0C4B5]">
                    {VERIFIED_STANDARD_SLIDES[index].body}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#333D38] pt-5">
                    <span className="text-xs font-medium tracking-wider text-[#718096] uppercase">
                      {VERIFIED_STANDARD_SLIDES[index].meta}
                    </span>
                    <Link
                      href="/contact"
                      className="text-xs font-semibold tracking-wider text-[#8FBC8F] uppercase hover:underline"
                    >
                      Submit Verified Review →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Slide Dots */}
          <div className="mt-6 flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setIndex(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dotIdx === index
                    ? "w-8 bg-[#8FBC8F]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
