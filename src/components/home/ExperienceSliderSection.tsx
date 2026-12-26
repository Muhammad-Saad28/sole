"use client";

import React, { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Pencil,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { SOLEFRESH_CONFIG, TestimonialItem } from "@/config/solefresh";

interface StoredReview extends TestimonialItem {
  email?: string;
}

const REVIEWS_STORAGE_KEY = "solefresh_reviews_v1";
const EMPTY_REVIEWS: StoredReview[] = [];
const reviewListeners = new Set<() => void>();
let cachedRawReviews: string | null | undefined;
let cachedParsedReviews: StoredReview[] = EMPTY_REVIEWS;

function emitReviewChange() {
  reviewListeners.forEach((listener) => listener());
}

function subscribeReviews(listener: () => void): () => void {
  reviewListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === REVIEWS_STORAGE_KEY) {
      cachedRawReviews = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    reviewListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getReviewsSnapshot(): StoredReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw === cachedRawReviews) {
      return cachedParsedReviews;
    }
    cachedRawReviews = raw;
    if (!raw) {
      cachedParsedReviews = EMPTY_REVIEWS;
      return cachedParsedReviews;
    }
    const parsed = JSON.parse(raw) as StoredReview[];
    if (Array.isArray(parsed)) {
      cachedParsedReviews = parsed.filter(
        (r) =>
          r &&
          typeof r.author === "string" &&
          typeof r.quote === "string" &&
          r.author.trim().length > 0 &&
          r.quote.trim().length > 0
      );
      return cachedParsedReviews;
    }
  } catch {
    // Ignore corrupted localStorage
  }
  cachedParsedReviews = EMPTY_REVIEWS;
  return cachedParsedReviews;
}

function getServerReviewsSnapshot(): StoredReview[] {
  return EMPTY_REVIEWS;
}

function saveReviews(reviews: StoredReview[]) {
  try {
    const serialized = JSON.stringify(reviews);
    window.localStorage.setItem(REVIEWS_STORAGE_KEY, serialized);
    cachedRawReviews = serialized;
    cachedParsedReviews = reviews;
  } catch {
    cachedParsedReviews = reviews;
  }
  emitReviewChange();
}

const VERIFIED_STANDARD_SLIDES = [
  {
    id: "verified-only",
    badge: "Community Reviews",
    title: "Real Feedback From Real Wearers.",
    body: "Share your experience with SOLEFRESH 120 mL. Submitted reviews appear right here with your name and email.",
    meta: "SOLEFRESH Pakistan · Authentic Community",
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
  const localReviews = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    getServerReviewsSnapshot
  );

  const allReviews: StoredReview[] = [
    ...localReviews,
    ...SOLEFRESH_CONFIG.testimonials,
  ];
  const hasReviews = allReviews.length > 0;
  const totalSlides = hasReviews
    ? allReviews.length
    : VERIFIED_STANDARD_SLIDES.length;

  const [index, setIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [quote, setQuote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const safeIndex = index % totalSlides;

  const prev = () => setIndex((i) => (i - 1 + totalSlides) % totalSlides);
  const next = () => setIndex((i) => (i + 1) % totalSlides);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setCity("");
    setQuote("");
    setError(null);
    setShowForm(false);
  };

  const handleEdit = (review: StoredReview) => {
    setEditingId(review.id);
    setName(review.author);
    setEmail(review.email ?? "");
    setCity(review.city === "Pakistan" ? "" : review.city);
    setQuote(review.quote);
    setError(null);
    setShowForm(true);
  };

  const handleRemove = (id: string) => {
    const updated = localReviews.filter((r) => r.id !== id);
    saveReviews(updated);
    if (editingId === id) {
      resetForm();
    }
    setIndex(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !quote.trim()) {
      setError("Please fill in your name, email, and review.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (editingId) {
      const updated = localReviews.map((r) =>
        r.id === editingId
          ? {
              ...r,
              author: name.trim(),
              email: email.trim(),
              city: city.trim() || "Pakistan",
              quote: quote.trim(),
            }
          : r
      );
      saveReviews(updated);
      resetForm();
      return;
    }

    const newReview: StoredReview = {
      id: `rev-${Date.now()}`,
      author: name.trim(),
      email: email.trim(),
      city: city.trim() || "Pakistan",
      footwearType: "Verified Visitor",
      quote: quote.trim(),
    };

    const updated = [newReview, ...localReviews];
    saveReviews(updated);
    setIndex(0);
    resetForm();
  };

  return (
    <section className="relative border-t border-[#333D38]/70 bg-[#111E2D]/35 py-14 sm:py-24 lg:py-32">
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

        <div className="mt-8 glass-card relative overflow-hidden rounded-[2rem] p-5 sm:mt-12 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 text-[#8FBC8F]">
                <MessageSquareQuote className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8FBC8F]/40 bg-[#8FBC8F]/10 px-4 py-2 font-display text-xs font-bold tracking-wider text-[#8FBC8F] uppercase transition-colors hover:bg-[#8FBC8F] hover:text-[#0C100F]"
              >
                {showForm ? (
                  <>
                    <X className="h-3.5 w-3.5" />
                    Close Form
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    Write a Review
                  </>
                )}
              </button>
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

          {/* Add Review Form (No DB — saved in browser localStorage) */}
          <AnimatePresence>
            {showForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSubmit}
                className="mt-6 overflow-hidden border-b border-[#333D38] pb-6"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="block text-[11px] font-semibold tracking-wider text-[#B0C4B5] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="glass-input mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-email"
                      className="block text-[11px] font-semibold tracking-wider text-[#B0C4B5] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="rev-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="glass-input mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-city"
                      className="block text-[11px] font-semibold tracking-wider text-[#B0C4B5] uppercase"
                    >
                      City (Optional)
                    </label>
                    <input
                      id="rev-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Lahore, Karachi..."
                      className="glass-input mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="rev-quote"
                    className="block text-[11px] font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="rev-quote"
                    rows={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share your experience with SOLEFRESH 120 mL..."
                    className="glass-input mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                {error && (
                  <p className="mt-3 text-xs text-[#8FBC8F]">{error}</p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] text-[#718096]">
                    Saved locally in your browser (no database required).
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#8FBC8F] px-5 py-2.5 font-display text-xs font-bold tracking-wider text-[#0C100F] uppercase transition-colors hover:bg-[#5F7A6C] hover:text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {editingId ? "Update Review" : "Post Review"}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-8 min-h-[170px]">
            <AnimatePresence mode="wait">
              {hasReviews ? (
                <motion.div
                  key={allReviews[safeIndex].id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-lg leading-relaxed text-white sm:text-2xl">
                    &ldquo;{allReviews[safeIndex].quote}&rdquo;
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="font-display font-bold text-[#8FBC8F]">
                        {allReviews[safeIndex].author}
                      </span>
                      {allReviews[safeIndex].email && (
                        <>
                          <span className="text-[#718096]">·</span>
                          <span className="text-[#B0C4B5]">
                            {allReviews[safeIndex].email}
                          </span>
                        </>
                      )}
                      <span className="text-[#718096]">·</span>
                      <span className="text-[#718096]">
                        {allReviews[safeIndex].city}
                      </span>
                    </div>

                    {localReviews.some(
                      (r) => r.id === allReviews[safeIndex].id
                    ) && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(allReviews[safeIndex])}
                          aria-label="Edit review"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#B0C4B5] transition-colors hover:border-[#8FBC8F]/50 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(allReviews[safeIndex].id)}
                          aria-label="Remove review"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#B0C4B5] transition-colors hover:border-red-400/50 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={VERIFIED_STANDARD_SLIDES[safeIndex].id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-block rounded-full border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#8FBC8F] uppercase">
                    {VERIFIED_STANDARD_SLIDES[safeIndex].badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {VERIFIED_STANDARD_SLIDES[safeIndex].title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B0C4B5]">
                    {VERIFIED_STANDARD_SLIDES[safeIndex].body}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#333D38] pt-5">
                    <span className="text-xs font-medium tracking-wider text-[#718096] uppercase">
                      {VERIFIED_STANDARD_SLIDES[safeIndex].meta}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowForm(true)}
                      className="text-xs font-semibold tracking-wider text-[#8FBC8F] uppercase hover:underline"
                    >
                      Be the First to Review →
                    </button>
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
                  dotIdx === safeIndex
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
