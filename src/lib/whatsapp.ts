import {
  formatPrice,
  isPriceConfigured,
  SOLEFRESH_CONFIG,
} from "@/config/solefresh";
import { HydratedCartItem } from "@/context/CartContext";

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
}

export interface CheckoutValidationErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  address?: string;
}

export function validateCheckoutForm(
  data: CheckoutFormData
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const digits = data.phone.replace(/[^\d+]/g, "");
  if (!digits || digits.replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a valid Pakistan mobile number.";
  }

  if (!data.city.trim() || data.city.trim().length < 2) {
    errors.city = "Please enter your delivery city.";
  }

  if (!data.address.trim() || data.address.trim().length < 8) {
    errors.address = "Please enter your complete street/house delivery address.";
  }

  return errors;
}

export function buildWhatsAppOrderMessage(
  items: HydratedCartItem[],
  subtotal: number | null,
  customer: CheckoutFormData
): string {
  const delivery = SOLEFRESH_CONFIG.shipping.deliveryCharge;
  const hasDelivery = typeof delivery === "number" && !Number.isNaN(delivery);

  const lines: string[] = [
    "NEW ORDER — SOLEFRESH PAKISTAN",
    "================================",
    "",
    "ORDER ITEMS:",
  ];

  items.forEach((item, index) => {
    const unitLabel = formatPrice(item.product.price, item.product.currency);
    const lineLabel =
      item.lineTotal !== null
        ? `PKR ${item.lineTotal.toLocaleString("en-PK")}`
        : "To be confirmed";

    lines.push(
      `${index + 1}. ${item.product.name} (${item.product.volume})`,
      `   Qty: ${item.quantity} | Unit Price: ${unitLabel} | Line Total: ${lineLabel}`
    );
  });

  lines.push("", "ORDER SUMMARY:");
  lines.push(
    `Subtotal: ${
      subtotal !== null
        ? `PKR ${subtotal.toLocaleString("en-PK")}`
        : "To be confirmed (Price pending release)"
    }`
  );

  if (hasDelivery) {
    lines.push(
      `Delivery Charges: ${
        delivery === 0 ? "Free" : `PKR ${delivery.toLocaleString("en-PK")}`
      }`
    );
  } else {
    lines.push(
      `Delivery Charges: ${SOLEFRESH_CONFIG.shipping.deliveryNote}`
    );
  }

  if (subtotal !== null && hasDelivery) {
    const total = subtotal + delivery;
    lines.push(`Total Payable (COD): PKR ${total.toLocaleString("en-PK")}`);
  } else if (
    subtotal !== null &&
    !hasDelivery &&
    items.every((i) => isPriceConfigured(i.product.price))
  ) {
    lines.push(
      `Total Payable (COD): PKR ${subtotal.toLocaleString("en-PK")} + Delivery`
    );
  } else {
    lines.push("Total Payable (COD): To be confirmed on WhatsApp");
  }

  lines.push(`Payment Method: ${SOLEFRESH_CONFIG.shipping.paymentMethod}`);

  lines.push(
    "",
    "CUSTOMER DETAILS:",
    `Full Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `City: ${customer.city.trim()}`,
    `Delivery Address: ${customer.address.trim()}`
  );

  if (customer.notes && customer.notes.trim().length > 0) {
    lines.push(`Additional Notes: ${customer.notes.trim()}`);
  }

  lines.push("", "Please confirm my SOLEFRESH order. Thank you!");

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string | null {
  const number = SOLEFRESH_CONFIG.whatsapp.businessNumber.trim();
  if (!/^[1-9]\d{7,14}$/.test(number)) {
    return null;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
