import Image from "next/image";
import monogram from "@/assets/brand/monograma-mually.png";
import { business } from "@/data/business";

/** Monograma "M" de Mually Nails + nombre. `light` lo pinta en blanco para fondos oscuros. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src={monogram}
        alt=""
        width={52}
        height={32}
        priority
        className={`h-8 w-auto shrink-0 ${light ? "brightness-0 invert" : ""}`}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-2xl font-semibold tracking-wide ${light ? "text-white" : "text-blush-800"}`}>
          {business.name}
        </span>
        <span className={`mt-0.5 text-[0.6rem] uppercase tracking-[0.3em] ${light ? "text-white/70" : "text-ink-soft"}`}>
          {business.tagline}
        </span>
      </span>
    </span>
  );
}
