"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Droplets, MessageCircle, Shield } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

export function WhySolefreshSection() {
  const product = SOLEFRESH_CONFIG.products[0];

  return (
    <section className="relative border-t border-white/10 bg-[#09111B]/55 py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#8FBC8F] uppercase">
              <span className="h-[1px] w-8 bg-[#8FBC8F]" />
              The Difference
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] font-bold tracking-tight text-white sm:text-5xl">
              NOT JUST ANOTHER
              <br />
              FRAGRANCE.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B0C4B5] sm:text-base">
            Engineered around real footwear habits in Pakistan — clean
            interior misting, durable travel hardware, and zero-friction
            WhatsApp ordering.
          </p>
        </motion.div>

        {/* Asymmetric Bento Editorial Grid */}
        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
          {/* Tall Featured Visual Tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#060B12] lg:col-span-5 lg:row-span-2"
          >
            <Image
              src="/images/p2.jpeg"
              alt="SOLEFRESH 120 mL studio bottle"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-contain p-4 transition-transform duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B12] via-[#060B12]/70 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-5 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8FBC8F] text-[#0D1622]">
                <Droplets className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                Targeted Interior Mist
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B0C4B5]">
                Formulated specifically for shoe interiors with a fine-mist
                atomizer that distributes evenly without drenching insoles.
              </p>
            </div>
          </motion.div>

          {/* Wide Top-Right Tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="glass-card-interactive flex flex-col justify-between rounded-[2rem] p-7 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 text-[#8FBC8F]">
                <Shield className="h-5 w-5" />
              </div>
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#718096] uppercase">
                Daily Rotation
              </span>
            </div>
            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold text-white">
                Built for Everyday Footwear
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B0C4B5] sm:text-base">
                Designed for daily sneakers, gym trainers, and formal pairs worn
                across Pakistan&apos;s warm, fast-paced urban routines.
              </p>
            </div>
          </motion.div>

          {/* Bottom-Right Split Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="glass-card-interactive flex flex-col justify-between rounded-[2rem] p-7 lg:col-span-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#172638] text-[#8FBC8F]">
              <Compass className="h-5 w-5" />
            </div>
            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-white">
                120 mL Travel Form
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B0C4B5]">
                Matte-black bottle with protective cap and Electric Volt nozzle.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="glass-card-interactive flex flex-col justify-between rounded-[2rem] border-[#8FBC8F]/25 p-7 lg:col-span-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8FBC8F]/15 text-[#8FBC8F]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-[#8FBC8F]/15 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#8FBC8F] uppercase">
                COD · PK
              </span>
            </div>
            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct WhatsApp Concierge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B0C4B5]">
                No accounts or gateways — build your cart and confirm Cash on
                Delivery directly on WhatsApp.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
