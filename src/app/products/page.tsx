import type { Metadata } from "next";
import React from "react";
import { ProductsView } from "@/components/ProductsView";
import { isPriceConfigured, SOLEFRESH_CONFIG } from "@/config/solefresh";

export const metadata: Metadata = {
  title: "Products — 120 mL Shoe Deodorizing Spray",
  description:
    "Shop SOLEFRESH 120 mL Shoe Deodorizing Spray in Pakistan. View studio gallery, specifications, and order via WhatsApp Cash on Delivery.",
};

export default function ProductsPage() {
  const product = SOLEFRESH_CONFIG.products[0];

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [
      `${SOLEFRESH_CONFIG.brand.siteUrl}${product.images.hero}`,
      `${SOLEFRESH_CONFIG.brand.siteUrl}${product.images.lifestyle}`,
    ],
    brand: {
      "@type": "Brand",
      name: SOLEFRESH_CONFIG.brand.name,
    },
    size: product.volume,
  };

  if (isPriceConfigured(product.price)) {
    jsonLd.offers = {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductsView products={SOLEFRESH_CONFIG.products} />
    </>
  );
}
