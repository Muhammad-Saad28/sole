"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

interface Hotspot {
  id: string;
  code: string;
  title: string;
  metric: string;
  description: string;
  top: string;
  left: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "nozzle",
    code: "01",
    title: "Electric Volt Atomizer",
    metric: "Fine-Mist Nozzle",
    description:
      "Precision-molded spray head engineered to disperse an even, controlled mist across toe boxes, insoles, and heel collars.",
    top: "15%",
    left: "50%",
  },
  {
    id: "cap",
    code: "02",
    title: "Protective Clear Cap",
    metric: "Travel Lock",
    description:
      "Snug-fit transparent shroud shields the atomizer inside gym bags, backpacks, and travel luggage.",
    top: "27%",
    left: "56%",
  },
  {
    id: "vessel",
    code: "03",
    title: "120 mL Matte Vessel",
    metric: "120 mL / 4.05 fl oz",
    description:
      "Compact, durable bottle proportions finished in deep matte black with our signature SOLEFRESH mark.",
    top: "56%",
    left: "48%",
  },
  {
    id: "formula",
    code: "04",
    title: "Quick-Dry Care",
    metric: "Sneakers · Trainers · Formal",
    description:
      "Designed for rapid interior misting so your footwear airs out cleanly between daily wears.",
    top: "78%",
    left: "52%",
  },
];

export function ProductScienceSection() {
  const [activeId, setActiveId] = useState<string>(HOTSPOTS[0].id);
  const product = SOLEFRESH_CONFIG.products[0];
  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#060B12]/50 py-24 sm:py-32">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#8FBC8F] uppercase">
            Interactive Hardware Anatomy
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            SCIENCE MEETS SHOE CARE.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#B0C4B5] sm:text-base">
            Select any glowing node on the 120 mL bottle to inspect its physical
            architecture.
          </p>
        </motion.div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          {/* Interactive Bottle Stage with Pulsing Hotspots */}
          <div className="relative flex justify-center lg:col-span-6">
            <div className="pointer-events-none absolute inset-10 rounded-full bg-[#8FBC8F]/12 blur-[100px]" />

            <div className="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-[2.25rem] border border-white/12 bg-[#04070C] shadow-[0_40px_100px_rgba(0,0,0,0.8)] sm:max-w-[380px]">
              <Image
                src={product.images.studio}
                alt="SOLEFRESH 120 mL interactive hardware view"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover"
              />

              {/* Hotspot Pins */}
              {HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`Inspect ${spot.title}`}
                    style={{ top: spot.top, left: spot.left }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span
                      className={`absolute inset-0 -m-2 rounded-full transition-opacity ${
                        isSelected
                          ? "animate-ping bg-[#8FBC8F]/45 opacity-100"
                          : "opacity-0 group-hover:opacity-60 bg-[#8FBC8F]/30"
                      }`}
                    />
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border font-display text-[11px] font-bold transition-all duration-300 ${
                        isSelected
                          ? "scale-110 border-[#8FBC8F] bg-[#8FBC8F] text-[#0D1622] shadow-[0_0_20px_#8FBC8F]"
                          : "border-white/40 bg-[#0D1622]/85 text-white backdrop-blur-md hover:border-[#8FBC8F]"
                      }`}
                    >
                      {spot.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Telemetry Readout + Quick Tabs */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex flex-wrap gap-2">
              {HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`rounded-full px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-all ${
                      active
                        ? "bg-[#8FBC8F] text-[#0D1622]"
                        : "glass-pill text-[#B0C4B5] hover:text-white"
                    }`}
                  >
                    {spot.code} · {spot.title.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            <div className="glass-card rounded-[2rem] p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpot.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#8FBC8F] uppercase">
                      Node {activeSpot.code}
                    </span>
                    <span className="text-xs font-medium tracking-wider text-[#718096] uppercase">
                      {activeSpot.metric}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">
                    {activeSpot.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#B0C4B5]">
                    {activeSpot.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs">
                <div>
                  <p className="text-[#718096] uppercase">Capacity</p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    120 mL
                  </p>
                </div>
                <div>
                  <p className="text-[#718096] uppercase">Dispersion</p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    Fine Mist
                  </p>
                </div>
                <div>
                  <p className="text-[#718096] uppercase">Finish</p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    Matte Black
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
