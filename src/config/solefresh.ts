export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  subtitle: string;
  volume: string;
  /**
   * Price in PKR. Keep `null` until the official retail price is finalized.
   * When `null`, the UI displays a configurable "Price Coming Soon" state
   * and prevents misleading numeric totals at checkout.
   */
  price: number | null;
  currency: string;
  inStock: boolean;
  badge?: string;
  description: string;
  editorialSummary: string;
  images: {
    hero: string;
    studio: string;
    lifestyle: string;
    gallery: Array<{
      src: string;
      alt: string;
      caption: string;
    }>;
  };
  specs: ProductSpec[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  city: string;
  footwearType: string;
  quote: string;
  verifiedDate?: string;
}

export interface SolefreshConfig {
  brand: {
    name: string;
    parentBrand: string;
    tagline: string;
    market: string;
    logo: string;
    announcement: string;
    siteUrl: string;
  };
  whatsapp: {
    /**
     * Official SOLEFRESH Pakistan WhatsApp Business number in international
     * format WITHOUT the `+` sign (e.g., "923001234567").
     * Keep empty string `""` until the official number is supplied.
     */
    businessNumber: string;
    displayNumber: string | null;
    orderConfirmationNote: string;
  };
  shipping: {
    /**
     * Delivery charge in PKR. Set `0` for free delivery or `null` when
     * delivery charges are calculated/confirmed on WhatsApp.
     */
    deliveryCharge: number | null;
    deliveryNote: string;
    paymentMethod: string;
    estimatedDispatch: string;
  };
  contact: {
    email: string | null;
    city: string;
    country: string;
    hours: string;
  };
  social: {
    instagram: string | null;
    facebook: string | null;
    tiktok: string | null;
  };
  products: Product[];
  testimonials: TestimonialItem[];
}

export const SOLEFRESH_CONFIG: SolefreshConfig = {
  brand: {
    name: "SOLEFRESH",
    parentBrand: "SOLE",
    tagline: "FRESHNESS. REDEFINED.",
    market: "Pakistan",
    logo: "/images/logo.jpeg",
    announcement:
      "SOLEFRESH 120 mL — Precision Footwear Care · Cash on Delivery Across Pakistan · Direct WhatsApp Ordering",
    siteUrl: "https://solefresh.pk",
  },
  whatsapp: {
    businessNumber: "923039572518",
    displayNumber: "+92 303 9572518",
    orderConfirmationNote:
      "Your order is not finalized until you send the pre-filled message in WhatsApp and receive confirmation from our team.",
  },
  shipping: {
    deliveryCharge: null, // Set numeric PKR value (or 0 for free delivery) when finalized
    deliveryNote: "Confirmed on WhatsApp based on your city & order",
    paymentMethod: "Cash on Delivery (COD)",
    estimatedDispatch: "Nationwide delivery across Pakistan",
  },
  contact: {
    email: null, // Configure official support email when ready
    city: "Pakistan",
    country: "Pakistan",
    hours: "Mon – Sat · 10:00 AM – 8:00 PM PKT",
  },
  social: {
    instagram: null,
    facebook: null,
    tiktok: null,
  },
  products: [
    {
      id: "solefresh-120ml",
      slug: "solefresh-120ml",
      name: "SOLEFRESH Shoe Deodorizing Spray",
      shortName: "SOLEFRESH",
      subtitle: "Shoe Deodorizing Spray",
      volume: "120 mL",
      price: null, // Unset until official retail price is finalized
      currency: "PKR",
      inStock: true,
      badge: "Signature Edition · 120 mL",
      description:
        "A precision-misted shoe deodorizing spray engineered for everyday footwear care in Pakistan. Housed in a sleek 120 mL matte-black atomizer with our signature Electric Volt nozzle.",
      editorialSummary:
        "Built for sneakers, leather dress shoes, gym trainers, and daily rotation pairs. Designed to refresh footwear interiors quickly without heavy residue.",
      images: {
        hero: "/images/p1.jpeg",
        studio: "/images/p2.jpeg",
        lifestyle: "/images/p3.jpeg",
        gallery: [
          {
            src: "/images/p1.jpeg",
            alt: "SOLEFRESH 120 mL Shoe Deodorizing Spray matte black bottle studio view",
            caption: "Studio Edition — 120 mL Matte Finish & Electric Volt Atomizer",
          },
          {
            src: "/images/p3.jpeg",
            alt: "SOLEFRESH 120 mL Shoe Deodorizing Spray on dark slate stone",
            caption: "Editorial — Crafted for Modern Footwear Rotation",
          },
          {
            src: "/images/p2.jpeg",
            alt: "SOLEFRESH 120 mL bottle silhouette in midnight lighting",
            caption: "Profile — Compact 120 mL Travel-Ready Form",
          },
        ],
      },
      specs: [
        { label: "Volume", value: "120 mL / 4.05 fl oz" },
        { label: "Format", value: "Fine-Mist Atomizer Spray" },
        { label: "Application", value: "Interior Footwear Deodorizing" },
        { label: "Payment", value: "Cash on Delivery (Pakistan)" },
        { label: "Ordering", value: "Direct WhatsApp Concierge" },
      ],
    },
  ],
  // Add verified customer reviews here as they are collected.
  testimonials: [],
};

export function formatPrice(
  price: number | null,
  currency = "PKR"
): string {
  if (price === null || Number.isNaN(price)) {
    return "Price Upon Release";
  }
  return `${currency} ${price.toLocaleString("en-PK")}`;
}

export function isPriceConfigured(price: number | null): price is number {
  return typeof price === "number" && !Number.isNaN(price) && price > 0;
}

export function isWhatsAppConfigured(): boolean {
  return /^[1-9]\d{7,14}$/.test(SOLEFRESH_CONFIG.whatsapp.businessNumber.trim());
}
