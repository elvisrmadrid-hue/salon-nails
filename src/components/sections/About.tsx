import Image from "next/image";
import logo from "@/assets/brand/logo-mually.png";
import frenchImage from "@/assets/images/trabajo-french-verde.jpg";
import { business } from "@/data/business";
import { about } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";

export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="overflow-hidden py-24 lg:py-32">
      <div className="container grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative mx-auto w-full max-w-md pb-16 pr-10 lg:max-w-none">
          <div aria-hidden="true" className="absolute -left-10 -top-10 h-40 w-40 rounded-full border border-blush-300/70" />
          <div className="card relative flex aspect-[4/5] flex-col items-start justify-start p-10 sm:p-12">
            <Image src={logo} alt={`Logotipo de ${business.name}`} sizes="(min-width: 1024px) 24rem, 60vw" className="mt-6 h-auto w-3/4" />
            <p className="mt-8 font-display text-3xl italic text-blush-700">— {about.signature}</p>
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-1/2 overflow-hidden rounded-[1.5rem] border-8 border-nude-200 shadow-soft">
            <Image
              src={frenchImage}
              alt="Uñas almendra en verde pistacho con una uña en francés, trabajo de Mually Nails"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading id="nosotros-title" eyebrow={about.eyebrow} title={about.title} align="left" />
          <div data-reveal className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul data-reveal className="mt-8 space-y-3">
            {about.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blush-700 text-white">
                  <CheckIcon width={14} height={14} strokeWidth={2.2} />
                </span>
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="#cotiza" size="lg" className="shrink-0 whitespace-nowrap">
              Cotiza tu set
            </ButtonLink>
            <p className="text-sm text-ink-soft">
              ¿Buscas papelería creativa o personal shopper desde U.S.? Visita{" "}
              <a
                href={business.sister.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blush-700 underline underline-offset-4"
              >
                {business.sister.name}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
