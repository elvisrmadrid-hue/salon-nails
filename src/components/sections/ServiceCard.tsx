import { business } from "@/data/business";
import type { Service } from "@/data/services";
import { formatPrice } from "@/lib/links";
import { StarIcon } from "@/components/ui/Icons";
import { ExampleBadge } from "@/components/ui/ExampleBadge";
import { QuoteServiceLink } from "@/components/quote/QuoteServiceLink";

export function ServiceCard({ service, number }: { service: Service; number: number }) {
  return (
    <article
      className={`card group flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-soft sm:p-7 ${
        service.favorite ? "border-blush-300 ring-1 ring-blush-200" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="step-badge" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        {service.favorite && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-700 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white">
            <StarIcon width={12} height={12} /> Favorito de Ally
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-3xl font-semibold leading-tight text-blush-700">{service.name}</h3>
      {service.subtitle && <p className="mt-1 text-sm uppercase tracking-wider text-ink-soft">{service.subtitle}</p>}
      <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{service.description}</p>

      <div className="mt-6 flex items-end justify-between gap-4 border-t border-nude-300/70 pt-5">
        <div>
          <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-soft">
            Desde
            {business.demoMode && service.priceIsExample && <ExampleBadge />}
          </p>
          <p className="whitespace-nowrap font-display text-2xl font-semibold leading-tight text-ink lining-nums">{formatPrice(service.price)}</p>
          {service.duration && <p className="mt-1 text-sm text-ink-soft">{service.duration}</p>}
        </div>
        <QuoteServiceLink serviceId={service.id} serviceName={service.name} />
      </div>
    </article>
  );
}
