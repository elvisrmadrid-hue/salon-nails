import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-nude-100 py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          id="servicios-title"
          eyebrow="Servicios"
          title="Conoce los diferentes sistemas"
          description="Elige el que mejor va con tus uñas y descubre cuánto costaría tu próximo set. Por favor, lee las políticas antes de agendar."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.id} data-reveal style={{ "--reveal-delay": `${(i % 4) * 90}ms` } as React.CSSProperties}>
              <ServiceCard service={service} number={i + 1} />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-ink-soft">
          El precio final depende de la manicura, el largo y los extras.{" "}
          <a href="#cotiza" className="font-medium text-blush-700 underline underline-offset-4 hover:text-blush-800">
            Calcula tu total aquí
          </a>
          .
        </p>
      </div>
    </section>
  );
}
