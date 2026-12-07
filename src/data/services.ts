/**
 * Sistemas de uñas que ofrece Mually Nails (paso 02 de la calculadora).
 *
 * Nombres y descripciones: tomados del sitio de Google de Mually Nails.
 * ⚠️ PRECIOS DE EJEMPLO (`priceIsExample: true`): pendientes de la lista real.
 */

export type Service = {
  /** Identificador único (se usa en la calculadora, el formulario y los enlaces ?servicio=). */
  id: string;
  name: string;
  /** Aclaración corta bajo el nombre. */
  subtitle?: string;
  description: string;
  /** Precio en la moneda configurada en business.ts. */
  price: number;
  /** true = precio provisional que se muestra con la etiqueta "Ejemplo". */
  priceIsExample: boolean;
  /** Duración aproximada. Vacío = no se muestra. */
  duration?: string;
  /** Destaca la tarjeta. */
  favorite?: boolean;
};

export const services: Service[] = [
  {
    id: "esmaltado-gel",
    name: "Esmaltado Gel",
    subtitle: "En uña natural",
    description:
      "Color en gel aplicado directamente sobre tu uña natural, sin extensiones ni estructura adicional. Brillo y duración para el día a día.",
    price: 15,
    priceIsExample: true,
  },
  {
    id: "builder-gel",
    name: "Builder Gel",
    subtitle: "Refuerzo de uña natural",
    description:
      "Sistema de refuerzo que aporta estructura y resistencia a tu uña natural. Es el sistema con el que más cómoda me siento y uno de mis favoritos.",
    price: 22,
    priceIsExample: true,
    favorite: true,
  },
  {
    id: "soft-gel",
    name: "Soft Gel",
    subtitle: "Extensiones con tips de gel",
    description: "Sistema de extensión con tips de gel para lograr más largo y una forma uniforme en todas tus uñas.",
    price: 25,
    priceIsExample: true,
  },
  {
    id: "poly-gel",
    name: "Poly Gel",
    subtitle: "Construcción y extensión",
    description:
      "Combina lo mejor del acrílico y del gel: más estructura, cuerpo y volumen para extensiones resistentes.",
    price: 28,
    priceIsExample: true,
  },
];

export const getService = (id: string) => services.find((s) => s.id === id);
