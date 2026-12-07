import Image from "next/image";
import monogram from "@/assets/brand/monograma-mually.png";
import { business } from "@/data/business";
import { hero, valueProps } from "@/data/content";
import { whatsappUrl } from "@/lib/links";
import { ButtonLink } from "@/components/ui/Button";
import { CalendarIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { HighlightIconView } from "@/components/ui/HighlightIcon";

/** Colores de la "paleta" decorativa: vino, rosa, nude, bronce (ojo de gato) y pistacho (French). */
const swatches = ["#72202d", "#d79a98", "#f0d9c8", "#9b7b52", "#a9c48a"];

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-36 lg:pb-28 lg:pt-48">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blush-200/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-cream/80 blur-3xl" />

      <div className="container relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="animate-fade-up">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 text-balance font-display text-5xl font-medium leading-[1.05] text-ink sm:text-6xl xl:text-7xl"
          >
            {hero.titleStart} <em className="font-normal italic text-blush-700">{hero.titleAccent}</em> {hero.titleEnd}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">{hero.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#cotiza" size="lg">
              Cotiza tu set
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="secondary" size="lg" aria-label="Agendar por WhatsApp (se abre en una pestaña nueva)">
              <WhatsAppIcon /> Agendar por WhatsApp
            </ButtonLink>
          </div>
        </div>

        {/* Composición decorativa (sin foto): arco vino con el monograma y una paleta de colores. */}
        <div aria-hidden="true" className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms] lg:max-w-[30rem]">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-arch border border-blush-400/50" />
          <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-arch bg-gradient-to-b from-blush-800 via-blush-700 to-blush-500 shadow-soft">
            {/* Anillos y destellos */}
            <div className="absolute left-1/2 top-[38%] h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
            <div className="absolute left-1/2 top-[38%] h-[52%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-[100%] bg-nude-200/15 blur-2xl" />
            <Sparkle className="left-[16%] top-[20%] h-6 w-6 text-white/70" />
            <Sparkle className="right-[18%] top-[30%] h-4 w-4 text-gold-300" />
            <Sparkle className="bottom-[30%] left-[22%] h-3 w-3 text-white/60" />
            <Sparkle className="bottom-[24%] right-[14%] h-7 w-7 text-white/50" />

            <Image src={monogram} alt="" priority sizes="320px" className="relative -mt-24 h-auto w-3/5 brightness-0 invert" />
            <p className="relative mt-5 text-xs uppercase tracking-[0.4em] text-white/80">{business.tagline}</p>

            {/* Paleta de "uñas" */}
            <div className="absolute bottom-[17%] flex items-end gap-3 sm:gap-4">
              {swatches.map((color, i) => (
                <svg
                  key={color}
                  viewBox="0 0 40 64"
                  className="w-8 drop-shadow-md sm:w-10"
                  style={{ transform: `translateY(${[6, 0, -4, 0, 6][i]}px) rotate(${[-12, -6, 0, 6, 12][i]}deg)` }}
                >
                  <path d="M20 2C9 2 4 16 4 30v20a12 12 0 0 0 12 12h8a12 12 0 0 0 12-12V30C36 16 31 2 20 2z" fill={color} />
                  <path d="M13 14c2-5 5-7 7-7" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-6 left-0 flex max-w-[17rem] items-center gap-3 rounded-2xl bg-cream/95 p-4 shadow-card backdrop-blur sm:-left-10">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-100 text-blush-700">
              <CalendarIcon />
            </span>
            <p className="text-sm leading-snug">
              <strong className="block font-medium text-ink">{hero.badgeTitle}</strong>
              <span className="text-ink-soft">{hero.badgeText}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="container relative mt-24 lg:mt-28">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-nude-300/60 bg-nude-300/60 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="flex gap-4 bg-cream p-6 lg:p-7"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blush-300 text-blush-700">
                <HighlightIconView icon={item.icon} />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Destello de cuatro puntas, como la estrella del logo. */
function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`absolute ${className}`} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
    </svg>
  );
}
