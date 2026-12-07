import { business } from "@/data/business";

export function whatsappUrl(message: string = business.whatsapp.defaultMessage): string {
  return `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = [
  business.address.street,
  business.address.city,
  business.address.region,
  business.address.postalCode,
].filter(Boolean).join(", ");

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  business.address.mapsQuery || fullAddress
)}`;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** 8 → "USD 8.00" (mismo formato que la calculadora de Mually Nails). */
export function formatPrice(amount: number): string {
  return `${business.currency} ${amount.toFixed(2)}`;
}
