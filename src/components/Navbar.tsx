"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount, openDrawer, isHydrated } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (searchOpen) setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProducts = SOLEFRESH_CONFIG.products.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.volume.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* SECTION 02 — FLOATING NAVIGATION */}
      <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "glass-nav shadow-[0_24px_60px_rgba(4,9,16,0.75)]"
              : "glass-nav/90 bg-[#0D1622]/70 backdrop-blur-xl border border-white/10"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FBC8F] rounded-xl"
          >
            <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-white/15 bg-[#0D1622] transition-transform duration-300 group-hover:scale-105">
              <Image
                src={SOLEFRESH_CONFIG.brand.logo}
                alt="SOLEFRESH emblem"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-[0.14em] text-white sm:text-lg">
                SOLE<span className="text-[#8FBC8F]">FRESH</span>
              </span>
              <span className="text-[9px] font-medium tracking-[0.26em] text-[#718096] uppercase">
                120 mL · Pakistan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FBC8F] ${
                    isActive
                      ? "text-white"
                      : "text-[#B0C4B5] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[#8FBC8F]/30 bg-[#172638]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions: Search, Cart, Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111E2D]/70 text-[#B0C4B5] transition-colors hover:border-[#8FBC8F]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FBC8F]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart, ${totalCount} items`}
              className="relative flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#172638]/85 px-3.5 text-sm font-medium text-white transition-all hover:border-[#8FBC8F]/50 hover:bg-[#172638] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FBC8F]"
            >
              <ShoppingBag className="h-4 w-4 text-[#8FBC8F]" />
              <span className="hidden sm:inline">Cart</span>
              <AnimatePresence mode="popLayout">
                {isHydrated && (
                  <motion.span
                    key={totalCount}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                      totalCount > 0
                        ? "bg-[#8FBC8F] text-[#0D1622]"
                        : "bg-white/10 text-[#B0C4B5]"
                    }`}
                  >
                    {totalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111E2D]/70 text-white transition-colors hover:border-[#8FBC8F]/40 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8FBC8F]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Quick Search Dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-2xl rounded-2xl glass-card p-4"
            >
              <div className="flex items-center gap-3 border-b border-[#333D38] pb-3">
                <Search className="h-4 w-4 text-[#8FBC8F]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SOLEFRESH 120 mL..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-white placeholder-[#718096] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-xs text-[#718096] hover:text-white"
                >
                  ESC
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        router.push("/products");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#09111B]">
                        <Image
                          src={product.images.hero}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-white">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#B0C4B5]">
                          {product.volume} · {product.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#8FBC8F]">
                        View →
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="py-3 text-center text-xs text-[#718096]">
                    No products matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 max-w-7xl rounded-2xl glass-card p-4 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-[#8FBC8F]/30 bg-[#172638] text-white"
                          : "text-[#B0C4B5] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#8FBC8F]" />
                      )}
                    </Link>
                  );
                })}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#333D38] pt-3">
                  <Link
                    href="/cart"
                    className="flex items-center justify-center rounded-xl border border-white/15 bg-[#111E2D] px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    View Cart ({totalCount})
                  </Link>
                  <Link
                    href="/checkout"
                    className="flex items-center justify-center rounded-xl bg-[#8FBC8F] px-4 py-2.5 text-xs font-bold text-[#0D1622]"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
