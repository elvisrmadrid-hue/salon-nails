import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { ContactInfo } from "@/components/booking/ContactInfo";

export function Booking() {
  // Sin webhook, el formulario envía la solicitud directamente por WhatsApp.
  const webhookConfigured = Boolean(process.env.RESERVAS_WEBHOOK_URL);

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-nude-100 py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          id="contacto-title"
          eyebrow="Horarios y citas"
          title="Agenda tu cita"
          description="Cuéntame qué servicio quieres y cuándo te viene bien. Te confirmo la disponibilidad por WhatsApp."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div data-reveal className="card relative p-6 sm:p-10">
            <BookingForm webhookConfigured={webhookConfigured} />
          </div>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
