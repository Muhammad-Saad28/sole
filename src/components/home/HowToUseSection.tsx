"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, SprayCan, Wind } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: SprayCan,
    title: "Shake & Uncap",
    description:
      "Give your 120 mL SOLEFRESH bottle a gentle shake and remove the clear protective cap to expose the Electric Volt atomizer.",
  },
  {
    number: "02",
    icon: Wind,
    title: "Mist Evenly Inside",
    description:
      "Point the nozzle into each shoe and apply 2 to 3 light, even sprays from heel to toe box for balanced interior coverage.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Air & Wear",
    description:
      "Allow your footwear a brief moment to air dry before putting them on or placing them back into your rotation.",
  },
];

export function HowToUseSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0D1622]/45 py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#8FBC8F] uppercase">
              <span className="h-[1px] w-8 bg-[#8FBC8F]" />
              Application Ritual
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              THREE SIMPLE STEPS.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B0C4B5] sm:text-base">
            Fast, clean, and effortless — built to fit seamlessly into your
            pre-wear or post-wear routine.
          </p>
        </motion.div>

        {/* Horizontal Editorial Timeline */}
        <div className="relative mt-10 sm:mt-16">
          {/* Connecting Line (Desktop) */}
          <div className="pointer-events-none absolute top-11 right-8 left-8 hidden h-[1px] bg-gradient-to-r from-[#8FBC8F]/60 via-white/15 to-[#8FBC8F]/60 lg:block" />

          <div className="grid gap-8 sm:gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.12 }}
                  className="group relative flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#09111B] shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-colors duration-300 group-hover:border-[#8FBC8F]/60 sm:h-20 sm:w-20">
                      <Icon className="h-5 w-5 text-[#8FBC8F] sm:h-7 sm:w-7" />
                    </div>
                    <span className="font-display text-4xl font-bold tracking-tighter text-stroke-volt select-none sm:text-6xl lg:text-7xl">
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-5 border-l border-white/10 pl-4 transition-colors duration-300 group-hover:border-[#8FBC8F]/50 sm:mt-8 sm:pl-6">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B0C4B5] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
