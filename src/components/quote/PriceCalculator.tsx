"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { business } from "@/data/business";
import { calculator } from "@/data/content";
import { extras, manicureTypes, type Extra } from "@/data/pricing";
import { services } from "@/data/services";
import { QUOTE_SERVICE_EVENT } from "@/lib/events";
import { formatPrice, whatsappUrl } from "@/lib/links";
import { buildQuoteMessage, clampQuantity, computeQuote, emptySelection, type QuoteSelection } from "@/lib/quote";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

const exampleTag = (isExample?: boolean) => (business.demoMode && isExample ? " · ejemplo" : "");

export function PriceCalculator() {
  const [selection, setSelection] = useState<QuoteSelection>(emptySelection);
  const quote = useMemo(() => computeQuote(selection), [selection]);

  // Las tarjetas de servicios pueden preseleccionar el sistema ("Cotizar").
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (services.some((s) => s.id === id)) setSelection((s) => ({ ...s, serviceId: id }));
    };
    window.addEventListener(QUOTE_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(QUOTE_SERVICE_EVENT, onSelect);
  }, []);

  const setExtra = (id: string, qty: number) =>
    setSelection((s) => ({ ...s, extras: { ...s.extras, [id]: qty } }));

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Step number="01" title="Manicura" subtitle="Elige el cuidado de tus uñas">
        <label htmlFor="quote-manicure" className="mb-2 block text-lg font-semibold text-ink">
          Tipo de manicura
        </label>
        <select
          id="quote-manicure"
          value={selection.manicureId}
          onChange={(e) => setSelection((s) => ({ ...s, manicureId: e.target.value }))}
          className="field-input text-lg"
        >
          <option value="">Selecciona una opción</option>
          {manicureTypes.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} — {formatPrice(m.price)}
              {exampleTag(m.isExample)}
            </option>
          ))}
        </select>
      </Step>

      <Step number="02" title="Sistema" subtitle="Selecciona el sistema que deseas">
        <label htmlFor="quote-system" className="mb-2 block text-lg font-semibold text-ink">
          Tipo de sistema
        </label>
        <select
          id="quote-system"
          value={selection.serviceId}
          onChange={(e) => setSelection((s) => ({ ...s, serviceId: e.target.value }))}
          className="field-input text-lg"
        >
          <option value="">Selecciona una opción</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} — {formatPrice(s.price)}
              {exampleTag(s.priceIsExample)}
            </option>
          ))}
        </select>
      </Step>

      <Step number="03" title="Extras" subtitle="Personaliza tu servicio">
        <ul className="grid gap-3 sm:grid-cols-2">
          {extras.map((extra) => (
            <li key={extra.id}>
              <ExtraCard extra={extra} value={selection.extras[extra.id] ?? 0} onChange={(q) => setExtra(extra.id, q)} />
            </li>
          ))}
        </ul>
      </Step>

      <div className="rounded-3xl bg-blush-700 px-6 py-8 text-center text-white shadow-soft sm:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/85">Total estimado</p>
        <p className="mt-3 font-display text-5xl font-semibold lining-nums" aria-live="polite" aria-atomic="true">
          {quote.complete ? formatPrice(quote.total) : <span aria-label="Sin calcular">—</span>}
        </p>
        <hr className="my-6 border-white/20" />

        {quote.complete ? (
          <>
            <ul className="mx-auto max-w-sm space-y-1.5 text-left text-sm">
              {quote.lines.map((line) => (
                <li key={line.label} className="flex justify-between gap-4">
                  <span className="text-white/85">{line.label}</span>
                  <span className="shrink-0 tabular-nums">{formatPrice(line.amount)}</span>
                </li>
              ))}
            </ul>
            {business.demoMode && quote.hasExamplePrices && (
              <p className="mt-4 text-xs text-white/75">Incluye precios de ejemplo pendientes de confirmar.</p>
            )}
            <ButtonLink
              href={whatsappUrl(buildQuoteMessage(quote))}
              variant="light"
              size="lg"
              className="mt-6 w-full sm:w-auto"
              aria-label="Agendar por WhatsApp con esta cotización (se abre en una pestaña nueva)"
            >
              <WhatsAppIcon /> Agendar por WhatsApp
            </ButtonLink>
            <p className="mt-4 text-xs leading-relaxed text-white/75">
              Reserva con un abono de {formatPrice(business.deposit)} que se descuenta del total.
            </p>
          </>
        ) : (
          <p className="text-lg">Selecciona tu manicura y sistema para calcular.</p>
        )}
        <p className="mt-3 text-xs text-white/70">{calculator.disclaimer}</p>
      </div>

      <button
        type="button"
        onClick={() => setSelection(emptySelection)}
        className="w-full rounded-xl border border-blush-700/60 bg-transparent py-3 text-sm text-blush-800 transition hover:bg-blush-700 hover:text-white"
      >
        Limpiar selección
      </button>

      <p className="pt-2 text-center text-xs uppercase tracking-[0.2em] text-ink-soft">
        {business.name} · {business.tagline}
      </p>
    </div>
  );
}

function Step({ number, title, subtitle, children }: { number: string; title: string; subtitle: string; children: ReactNode }) {
  const id = `quote-step-${number}`;
  return (
    <section aria-labelledby={id} className="card p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="step-badge" aria-hidden="true">
          {number}
        </span>
        <div>
          <h3 id={id} className="font-display text-2xl font-semibold leading-tight text-blush-700">
            {title}
          </h3>
          <p className="text-xs text-ink-soft">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function ExtraCard({ extra, value, onChange }: { extra: Extra; value: number; onChange: (qty: number) => void }) {
  const inputId = `extra-${extra.id}`;
  const priceId = `${inputId}-price`;
  const price = (
    <p id={priceId} className="mt-1 text-xs text-blush-700">
      {formatPrice(extra.price)} · {extra.unit}
      {exampleTag(extra.isExample)}
    </p>
  );

  if (extra.kind === "toggle") {
    return (
      <label
        htmlFor={inputId}
        className={`flex h-full cursor-pointer flex-col rounded-2xl border bg-white p-4 transition ${
          value ? "border-blush-500 ring-2 ring-blush-100" : "border-nude-300 hover:border-blush-300"
        }`}
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-ink">
          <input
            id={inputId}
            type="checkbox"
            checked={value > 0}
            onChange={(e) => onChange(e.target.checked ? 1 : 0)}
            aria-describedby={priceId}
            className="h-4 w-4 accent-blush-700"
          />
          {extra.name}
        </span>
        {price}
      </label>
    );
  }

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border bg-white p-4 transition ${
        value ? "border-blush-500 ring-2 ring-blush-100" : "border-nude-300"
      }`}
    >
      <label htmlFor={inputId} className="text-sm font-semibold text-ink">
        {extra.name}
      </label>
      {price}
      <input
        id={inputId}
        type="number"
        inputMode="numeric"
        min={0}
        max={extra.max}
        step={1}
        value={value}
        onChange={(e) => onChange(clampQuantity(e.target.valueAsNumber, extra.max))}
        onFocus={(e) => e.target.select()}
        aria-describedby={priceId}
        className="field-input mt-3 py-2 text-sm"
      />
      <p className="mt-1.5 text-xs text-ink-soft">{extra.unit}</p>
    </div>
  );
}
