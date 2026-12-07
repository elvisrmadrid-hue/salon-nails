"use client";

import { buttonClasses } from "@/components/ui/Button";
import { QUOTE_SERVICE_EVENT } from "@/lib/events";

/** Lleva a la calculadora con el sistema ya seleccionado. */
export function QuoteServiceLink({ serviceId, serviceName }: { serviceId: string; serviceName: string }) {
  return (
    <a
      href="#cotiza"
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_SERVICE_EVENT, { detail: serviceId }))}
      aria-label={`Cotizar ${serviceName}`}
      className={buttonClasses("secondary", "md", "shrink-0")}
    >
      Cotizar
    </a>
  );
}
