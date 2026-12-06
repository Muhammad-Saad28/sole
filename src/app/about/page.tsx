import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

export const metadata: Metadata = {
  title: "About SOLEFRESH",
  description:
    "Discover the story behind SOLEFRESH — Pakistan's modern 120 mL shoe deodorizing spray built by SOLE.",
};

export default function AboutPage() {
  const product = SOLEFRESH_CONFIG.products[0];

  return (
    <div className="relative overflow-hidden bg-[#0D1622]/45 py-14 sm:py-24">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
              About {SOLEFRESH_CONFIG.brand.name}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-tight text-white sm:text-6xl">
              FRESHNESS.
              <br />
              <span className="text-gradient-volt">REDEFINED.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#B0C4B5] sm:text-lg">
              Born under <span className="font-semibold text-white">SOLE</span>{" "}
              for Pakistan&apos;s growing sneaker and footwear culture,
              SOLEFRESH elevates everyday shoe care into a deliberate,
              design-driven ritual.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#B0C4B5]">
              Rather than treating footwear maintenance as an afterthought, we
              focused on a single signature essential: the 120 mL Shoe
              Deodorizing Spray — housed in a matte-black bottle with our
              high-visibility Electric Volt atomizer.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-[#8FBC8F]">
                  120 mL
                </p>
                <p className="mt-1 text-xs tracking-wider text-[#B0C4B5] uppercase">
                  Precision Atomizer
                </p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-white">
                  WhatsApp
                </p>
                <p className="mt-1 text-xs tracking-wider text-[#B0C4B5] uppercase">
                  Direct COD Ordering
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="volt-glow inline-flex items-center gap-2 rounded-2xl bg-[#8FBC8F] px-7 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
              >
                Explore 120 mL Spray
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#111E2D] px-7 py-4 font-display text-sm font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#8FBC8F]/40"
              >
                Contact Concierge
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-card overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#09111B]">
                <Image
                  src={product.images.lifestyle}
                  alt="SOLEFRESH 120 mL editorial photography"
                  fill
                  sizes="(max-width: 1024px) 95vw, 540px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
