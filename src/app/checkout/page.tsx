"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import {
  formatPrice,
  isWhatsAppConfigured,
  SOLEFRESH_CONFIG,
} from "@/config/solefresh";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  CheckoutFormData,
  CheckoutValidationErrors,
  validateCheckoutForm,
} from "@/lib/whatsapp";

export default function CheckoutPage() {
  const { items, subtotal, isHydrated } = useCart();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [configNotice, setConfigNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const delivery = SOLEFRESH_CONFIG.shipping.deliveryCharge;
  const hasDelivery = typeof delivery === "number" && !Number.isNaN(delivery);
  const whatsappConfigured = isWhatsAppConfigured();

  const totalLabel = useMemo(() => {
    if (subtotal !== null && hasDelivery) {
      return `PKR ${(subtotal + delivery).toLocaleString("en-PK")}`;
    }
    if (subtotal !== null) {
      return `PKR ${subtotal.toLocaleString("en-PK")} + Delivery`;
    }
    return "Confirmed on WhatsApp";
  }, [subtotal, hasDelivery, delivery]);

  const handleFieldChange = (
    field: keyof CheckoutFormData,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfigNotice(null);

    if (items.length === 0) return;

    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const message = buildWhatsAppOrderMessage(items, subtotal, form);
    setGeneratedMessage(message);

    const waUrl = buildWhatsAppUrl(message);
    if (!waUrl) {
      setConfigNotice(
        "The official SOLEFRESH WhatsApp Business number is not configured yet in src/config/solefresh.ts. Your formatted order message has been generated below for review."
      );
      return;
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="relative min-h-[80vh] bg-[#0D1622]/45 py-12 sm:py-20">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-[#333D38] pb-8">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Cart
          </Link>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            WHATSAPP CHECKOUT
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#B0C4B5] sm:text-base">
            Enter your delivery details below to generate a pre-filled WhatsApp
            order message. Payment is{" "}
            <span className="font-semibold text-white">
              {SOLEFRESH_CONFIG.shipping.paymentMethod}
            </span>
            .
          </p>
        </div>

        {!isHydrated ? (
          <div className="py-20 text-center text-sm text-[#B0C4B5]">
            Loading checkout...
          </div>
        ) : items.length === 0 ? (
          <div className="glass-card mx-auto max-w-lg rounded-[2rem] p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#09111B]">
              <ShoppingBag className="h-7 w-7 text-[#718096]" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-white">
              No items in your cart
            </h2>
            <p className="mt-3 text-sm text-[#B0C4B5]">
              Add SOLEFRESH 120 mL Shoe Deodorizing Spray to your cart before
              checking out.
            </p>
            <Link
              href="/products"
              className="volt-glow mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#8FBC8F] px-7 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Checkout Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-[2rem] p-6 sm:p-8 lg:col-span-7"
            >
              <h2 className="font-display text-xl font-bold text-white">
                Delivery Information (Pakistan)
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      handleFieldChange("fullName", e.target.value)
                    }
                    placeholder="e.g. Bilal Ahmed"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3.5 text-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#5F7A6C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        handleFieldChange("phone", e.target.value)
                      }
                      placeholder="03XX-XXXXXXX"
                      className="glass-input mt-2 w-full rounded-xl px-4 py-3.5 text-sm"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#5F7A6C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                    >
                      City *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) =>
                        handleFieldChange("city", e.target.value)
                      }
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      className="glass-input mt-2 w-full rounded-xl px-4 py-3.5 text-sm"
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-xs text-[#5F7A6C]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Complete Delivery Address *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    required
                    value={form.address}
                    onChange={(e) =>
                      handleFieldChange("address", e.target.value)
                    }
                    placeholder="House / Street / Sector / Landmark"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3.5 text-sm"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-[#5F7A6C]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Additional Order Notes (Optional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={form.notes ?? ""}
                    onChange={(e) =>
                      handleFieldChange("notes", e.target.value)
                    }
                    placeholder="Preferred delivery timing or landmark instructions"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3.5 text-sm"
                  />
                </div>
              </div>

              {/* Payment Method Box */}
              <div className="mt-6 rounded-2xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/8 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8FBC8F] uppercase">
                      Payment Method
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-white">
                      CASH ON DELIVERY
                    </p>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-[#8FBC8F]" />
                </div>
              </div>

              {/* Important Transparency Notice */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#333D38] bg-[#09111B]/70 p-4 text-xs leading-relaxed text-[#B0C4B5]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8FBC8F]" />
                <p>{SOLEFRESH_CONFIG.whatsapp.orderConfirmationNote}</p>
              </div>

              {!whatsappConfigured && (
                <div className="mt-4 rounded-2xl border border-white/15 bg-[#172638]/70 p-4 text-xs leading-relaxed text-[#B0C4B5]">
                  Note: Official WhatsApp Business number is currently
                  unconfigured in{" "}
                  <code className="text-[#8FBC8F]">src/config/solefresh.ts</code>
                  . Clicking below will validate your form and preview the exact
                  WhatsApp order message.
                </div>
              )}

              <button
                type="submit"
                className="volt-glow mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#8FBC8F] px-6 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
              >
                <MessageCircle className="h-4 w-4" />
                CONFIRM ORDER ON WHATSAPP
              </button>

              {configNotice && (
                <p className="mt-4 rounded-xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 p-3.5 text-xs text-[#8FBC8F]">
                  {configNotice}
                </p>
              )}

              {generatedMessage && (
                <div className="mt-6 rounded-2xl border border-[#333D38] bg-[#09111B] p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#333D38] pb-3">
                    <span className="text-xs font-semibold tracking-wider text-white uppercase">
                      Generated WhatsApp Order Message
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#8FBC8F] hover:bg-white/5"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#B0C4B5]">
                    {generatedMessage}
                  </pre>
                </div>
              )}
            </form>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5">
              <div className="glass-card sticky top-28 rounded-[2rem] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-4 border-b border-[#333D38] pb-6">
                  {items.map(({ product, quantity, lineTotal }) => (
                    <div key={product.id} className="flex items-center gap-4">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#09111B]">
                        <Image
                          src={product.images.hero}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-bold text-white">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#B0C4B5]">
                          {product.volume} · Qty: {quantity}
                        </p>
                        <p className="text-xs text-[#718096]">
                          Unit: {formatPrice(product.price, product.currency)}
                        </p>
                      </div>
                      <div className="text-right font-display text-sm font-bold text-[#8FBC8F]">
                        {lineTotal !== null
                          ? `PKR ${lineTotal.toLocaleString("en-PK")}`
                          : "TBD"}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-b border-[#333D38] pb-6 text-sm">
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-white">
                      {subtotal !== null
                        ? `PKR ${subtotal.toLocaleString("en-PK")}`
                        : "To be confirmed"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Delivery Charges</span>
                    <span className="text-right text-xs text-[#B0C4B5]">
                      {hasDelivery
                        ? delivery === 0
                          ? "Free"
                          : `PKR ${delivery.toLocaleString("en-PK")}`
                        : SOLEFRESH_CONFIG.shipping.deliveryNote}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#B0C4B5]">
                    <span>Payment Method</span>
                    <span className="font-semibold text-white">
                      CASH ON DELIVERY
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between">
                  <span className="font-display text-sm font-bold text-white uppercase">
                    Total Payable
                  </span>
                  <span className="font-display text-xl font-bold text-[#8FBC8F]">
                    {totalLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
