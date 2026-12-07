import { business } from "@/data/business";
import { extras, manicureTypes } from "@/data/pricing";
import { getService } from "@/data/services";
import { formatPrice } from "@/lib/links";

/** Selección de la calculadora. Las cantidades de extras se guardan por id (toggle = 0 o 1). */
export type QuoteSelection = {
  manicureId: string;
  serviceId: string;
  extras: Record<string, number>;
};

export const emptySelection: QuoteSelection = { manicureId: "", serviceId: "", extras: {} };

export type QuoteLine = { label: string; amount: number; isExample?: boolean };

export type Quote =
  | { complete: false }
  | { complete: true; lines: QuoteLine[]; total: number; hasExamplePrices: boolean };

/** Suma en centavos para evitar errores de redondeo (0.1 + 0.2…). */
const cents = (n: number) => Math.round(n * 100);

export function clampQuantity(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.floor(value)));
}

export function computeQuote(sel: QuoteSelection): Quote {
  const manicure = manicureTypes.find((m) => m.id === sel.manicureId);
  const service = getService(sel.serviceId);
  if (!manicure || !service) return { complete: false };

  const lines: QuoteLine[] = [
    { label: `Manicura ${manicure.name.toLowerCase()}`, amount: manicure.price, isExample: manicure.isExample },
    { label: service.name, amount: service.price, isExample: service.priceIsExample },
  ];

  for (const extra of extras) {
    const raw = sel.extras[extra.id] ?? 0;
    const qty = extra.kind === "toggle" ? (raw > 0 ? 1 : 0) : clampQuantity(raw, extra.max);
    if (!qty) continue;
    lines.push({
      label: extra.kind === "toggle" ? extra.name : `${extra.name} × ${qty}`,
      amount: (cents(extra.price) * qty) / 100,
      isExample: extra.isExample,
    });
  }

  const total = lines.reduce((sum, l) => sum + cents(l.amount), 0) / 100;
  return { complete: true, lines, total, hasExamplePrices: lines.some((l) => l.isExample) };
}

/** Mensaje de WhatsApp con la cotización, listo para enviar. */
export function buildQuoteMessage(quote: Extract<Quote, { complete: true }>): string {
  return [
    `¡Hola ${business.name}! Quisiera agendar una cita con esta cotización:`,
    "",
    ...quote.lines.map((l) => `• ${l.label}: ${formatPrice(l.amount)}`),
    "",
    `Total estimado: ${formatPrice(quote.total)}`,
    "",
    "¿Qué días tienes disponibles? ¡Gracias!",
  ].join("\n");
}
