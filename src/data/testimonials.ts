export type Testimonial = {
  id: string;
  name: string;
  service: string;
  quote: string;
  /** De 1 a 5. */
  rating: number;
  /** true = opinión ficticia de ejemplo (se muestra con una etiqueta). */
  isExample: boolean;
};

// ⚠️ OPINIONES DE EJEMPLO. Reemplázalas por opiniones reales de clientas
// (con su permiso) y marca `isExample: false`.
export const testimonials: Testimonial[] = [
  {
    id: "ejemplo-1",
    name: "Clienta de ejemplo 1",
    service: "Builder Gel",
    quote:
      "Aquí irá la opinión de una clienta real. Por ejemplo: mis uñas por fin crecen fuertes y el set me duró perfecto varias semanas.",
    rating: 5,
    isExample: true,
  },
  {
    id: "ejemplo-2",
    name: "Clienta de ejemplo 2",
    service: "Soft Gel · Ojo de gato",
    quote:
      "Aquí irá la opinión de una clienta real. Por ejemplo: el diseño quedó tal como lo imaginaba y la atención fue súper cuidadosa.",
    rating: 5,
    isExample: true,
  },
  {
    id: "ejemplo-3",
    name: "Clienta de ejemplo 3",
    service: "Esmaltado Gel",
    quote:
      "Aquí irá la opinión de una clienta real. Por ejemplo: un espacio tranquilo, puntual y con muchos colores para elegir.",
    rating: 5,
    isExample: true,
  },
];
