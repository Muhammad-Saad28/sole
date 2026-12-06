"use client";

import React from "react";

const ITEMS = [
  "FRESHNESS. REDEFINED.",
  "120 mL PRECISION ATOMIZER",
  "CASH ON DELIVERY ACROSS PAKISTAN",
  "DIRECT WHATSAPP CONCIERGE",
  "MATTE OBSIDIAN × ELECTRIC VOLT",
];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#070D15] py-3.5 select-none">
      <div className="animate-marquee items-center gap-10">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-display text-xs font-bold tracking-[0.26em] text-[#B0C4B5] uppercase sm:text-sm">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FBC8F] shadow-[0_0_10px_#8FBC8F]" />
          </div>
        ))}
      </div>
    </div>
  );
}
