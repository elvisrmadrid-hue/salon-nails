import Image from "next/image";
import type { Service } from "@/data/services";
import { formatPrice } from "@/lib/links";
import { SparkleIcon, StarIcon } from "@/components/ui/Icons";
import { QuoteServiceLink } from "@/components/quote/QuoteServiceLink";

export function ServiceCard({ service, number }: { service: Service; number: number }) {
  return (
    <article
      className={`card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:shadow-soft ${
        service.favorite ? "border-blush-300 ring-1 ring-blush-200" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.imageAlt ?? ""}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          // Ilustración mientras no haya foto propia del servicio.
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-blush-100 via-nude-100 to-blush-200">
            <div className="text-center">
              <SparkleIcon width={40} height={40} className="mx-auto text-blush-500" />
              <p className="mt-3 font-display text-3xl italic text-blush-700">{service.name}</p>
            </div>
          </div>
        )}
        <span className="step-badge absolute left-4 top-4 shadow-sm" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        {service.favorite && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-blush-700 shadow-sm">
            <StarIcon width={12} height={12} /> Favorito de Ally
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-3xl font-semibold leading-tight text-blush-700">{service.name}</h3>
        {service.subtitle && <p className="mt-1 text-sm uppercase tracking-wider text-ink-soft">{service.subtitle}</p>}
        <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{service.description}</p>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-nude-300/70 pt-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-ink-soft">Precio base</p>
            {service.price === null ? (
              <p className="font-display text-xl font-semibold text-ink">Precio por estimar</p>
            ) : (
              <p className="whitespace-nowrap font-display text-2xl font-semibold leading-tight text-ink lining-nums">
                {formatPrice(service.price)}
              </p>
            )}
          </div>
          {service.price !== null && <QuoteServiceLink serviceId={service.id} serviceName={service.name} />}
        </div>
      </div>
    </article>
  );
}
