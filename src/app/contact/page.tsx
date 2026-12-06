"use client";

import React, { useState } from "react";
import { Clock, MapPin, MessageCircle, Send } from "lucide-react";
import { isWhatsAppConfigured, SOLEFRESH_CONFIG } from "@/config/solefresh";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const whatsappReady = isWhatsAppConfigured();

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    if (!name.trim() || !message.trim()) {
      setNotice("Please enter your name and inquiry message.");
      return;
    }

    const formatted = [
      "INQUIRY — SOLEFRESH PAKISTAN",
      `Name: ${name.trim()}`,
      city.trim() ? `City: ${city.trim()}` : null,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(formatted);
    if (!url) {
      setNotice(
        "Official WhatsApp business number is not configured yet in src/config/solefresh.ts."
      );
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative overflow-hidden bg-[#0D1622]/45 py-14 sm:py-24">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#8FBC8F] uppercase">
            Concierge · Pakistan
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            CONTACT SOLEFRESH.
          </h1>
          <p className="mt-4 text-base text-[#B0C4B5]">
            Questions about orders, bulk requests, or footwear care? Reach our
            team directly through WhatsApp concierge.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8FBC8F]/15 text-[#8FBC8F]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    WhatsApp Concierge
                  </h2>
                  <p className="mt-1 text-sm text-[#B0C4B5]">
                    {whatsappReady && SOLEFRESH_CONFIG.whatsapp.displayNumber
                      ? SOLEFRESH_CONFIG.whatsapp.displayNumber
                      : "Official business number pending configuration"}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8FBC8F]/15 text-[#8FBC8F]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Service Region
                  </h2>
                  <p className="mt-1 text-sm text-[#B0C4B5]">
                    {SOLEFRESH_CONFIG.shipping.estimatedDispatch}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8FBC8F]/15 text-[#8FBC8F]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Support Hours
                  </h2>
                  <p className="mt-1 text-sm text-[#B0C4B5]">
                    {SOLEFRESH_CONFIG.contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleInquiry}
              className="glass-card rounded-[2rem] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-white">
                Send a WhatsApp Inquiry
              </h2>
              <p className="mt-1 text-sm text-[#B0C4B5]">
                Compose your message below and open it directly in WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Hamza Tariq"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    City (Optional)
                  </label>
                  <input
                    id="contact-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lahore, Karachi, Islamabad"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider text-[#B0C4B5] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              {notice && (
                <p className="mt-4 rounded-xl border border-[#8FBC8F]/30 bg-[#8FBC8F]/10 px-4 py-3 text-xs text-[#8FBC8F]">
                  {notice}
                </p>
              )}

              <button
                type="submit"
                className="volt-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8FBC8F] px-6 py-4 font-display text-sm font-bold tracking-[0.12em] text-[#0D1622] uppercase transition-all hover:bg-[#5F7A6C]"
              >
                <Send className="h-4 w-4" />
                Open Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
