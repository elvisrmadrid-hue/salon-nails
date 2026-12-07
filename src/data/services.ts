import type { StaticImageData } from "next/image";
import esmaltadoGel from "@/assets/images/servicio-esmaltado-gel.jpg";
import builderGel from "@/assets/images/servicio-builder-gel.jpg";
import softGel from "@/assets/images/servicio-soft-gel.jpg";

/**
 * Sistemas de uñas de Mually Nails (paso 02 de la calculadora).
 *
 * Precios: los de la calculadora de Mually Nails (Google Apps Script, diciembre 2026).
 * Descripciones y fotos: las del sitio de Google de Mually Nails.
 * Para un precio pendiente, pon `price: null`: se mostrará "Precio por estimar".
 */

export type Service = {
  /** Identificador único (se usa en la calculadora, el formulario y los enlaces ?servicio=). */
  id: string;
  name: string;
  /** Aclaración corta bajo el nombre. */
  subtitle?: string;
  description: string;
  /** Precio base en la moneda de business.ts. `null` = precio por estimar. */
  price: number | null;
  /** Foto del servicio. Sin foto se muestra una ilustración. */
  image?: StaticImageData;
  imageAlt?: string;
  /** Destaca la tarjeta. */
  favorite?: boolean;
};

export const services: Service[] = [
  {
    id: "esmaltado-gel",
    name: "Esmaltado Gel",
    subtitle: "Sin sistema · en uña natural",
    description:
      "Color en gel aplicado directamente sobre tu uña natural, sin extensiones ni estructura adicional. Brillo y duración para el día a día.",
    price: 6,
    image: esmaltadoGel,
    imageAlt: "Gota de esmalte en gel color vino cayendo sobre una uña natural",
  },
  {
    id: "rubber",
    name: "Rubber",
    subtitle: "Base flexible",
    description: "Base de gel flexible que nivela la superficie de tu uña natural y le da un ligero refuerzo antes del color.",
    price: 8,
  },
  {
    id: "builder-gel",
    name: "Builder Gel",
    subtitle: "Refuerzo de uña natural",
    description:
      "Sistema de refuerzo que aporta estructura y resistencia a tu uña natural. Es el sistema con el que más cómoda me siento y uno de mis favoritos.",
    price: 10,
    image: builderGel,
    imageAlt: "Pincel aplicando builder gel sobre una uña",
    favorite: true,
  },
  {
    id: "soft-gel",
    name: "Soft Gel",
    subtitle: "Extensiones con tips de gel",
    description: "Sistema de extensión con tips de gel para lograr más largo y una forma uniforme en todas tus uñas.",
    price: 10,
    image: softGel,
    imageAlt: "Colocación de un tip de gel transparente sobre una uña natural",
  },
  {
    id: "poly-gel",
    name: "Poly Gel",
    subtitle: "Construcción y extensión",
    description:
      "Combina lo mejor del acrílico y del gel: más estructura, cuerpo y volumen para extensiones resistentes.",
    price: 12,
  },
];

export const getService = (id: string) => services.find((s) => s.id === id);

/** Servicios con precio definido (los únicos que se pueden calcular). */
export const pricedServices = services.filter((s): s is Service & { price: number } => s.price !== null);
