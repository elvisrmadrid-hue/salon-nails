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

        {/* Flex centrado: con 5 servicios la última fila queda equilibrada. */}
        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {services.map((service, i) => (
            <li
              key={service.id}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <ServiceCard service={service} number={i + 1} />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-ink-soft">
          El precio final depende de la manicura y los extras que elijas.{" "}
          <a href="#cotiza" className="font-medium text-blush-700 underline underline-offset-4 hover:text-blush-800">
            Calcula tu total aquí
          </a>
          .
        </p>
      </div>
    </section>
  );
}
