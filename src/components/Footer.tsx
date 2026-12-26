import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#333D38] bg-[#09111B] text-[#B0C4B5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/15 bg-[#0D1622]">
                <Image
                  src={SOLEFRESH_CONFIG.brand.logo}
                  alt="SOLEFRESH logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.14em] text-white">
                  SOLE<span className="text-[#8FBC8F]">FRESH</span>
                </p>
                <p className="text-[10px] tracking-[0.24em] text-[#718096] uppercase">
                  {SOLEFRESH_CONFIG.brand.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#B0C4B5]">
              Next-generation 120 mL shoe deodorizing spray crafted for
              Pakistan&apos;s climate and modern footwear rotation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#8FBC8F]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-[#8FBC8F]"
                >
                  Products (120 mL)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#8FBC8F]"
                >
                  About SOLEFRESH
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#8FBC8F]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Shopping & Ordering */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white uppercase">
              Ordering &amp; Delivery
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-[#8FBC8F]"
                >
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="transition-colors hover:text-[#8FBC8F]"
                >
                  WhatsApp Checkout
                </Link>
              </li>
              <li className="text-[#718096]">
                {SOLEFRESH_CONFIG.shipping.paymentMethod}
              </li>
              <li className="text-[#718096]">
                {SOLEFRESH_CONFIG.shipping.estimatedDispatch}
              </li>
            </ul>
          </div>

          {/* Contact & Policies */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-white uppercase">
              Concierge &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Region: {SOLEFRESH_CONFIG.contact.country}</li>
              <li className="text-[#718096]">
                Hours: {SOLEFRESH_CONFIG.contact.hours}
              </li>
              <li className="text-xs leading-relaxed text-[#718096]">
                Orders are confirmed directly via official SOLEFRESH WhatsApp
                after you send your pre-filled order message.
              </li>
              {SOLEFRESH_CONFIG.social.instagram && (
                <li>
                  <a
                    href={SOLEFRESH_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#8FBC8F] transition-colors hover:underline"
                  >
                    Instagram (@solefresh2026) →
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#333D38] pt-8 text-xs text-[#718096] sm:flex-row sm:items-center">
          <p>
            © {year} SOLEFRESH ({SOLEFRESH_CONFIG.brand.parentBrand}). All rights
            reserved.
          </p>
          <p className="tracking-wider uppercase">
            Midnight Navy · Electric Volt · Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
