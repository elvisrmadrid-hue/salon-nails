/**
 * Datos del negocio.
 *
 * Datos tomados de https://sites.google.com/view/muallynails (diciembre 2026).
 * Mientras `demoMode` sea `true`, el sitio muestra un aviso de que hay
 * fotos y opiniones de ejemplo y pide a los buscadores que no lo indexen.
 */

export const business = {
  /** Muestra el aviso de "fotos y opiniones de ejemplo" y evita que Google indexe el sitio. Cámbialo a false cuando todo sea real. */
  demoMode: true,

  name: "Mually Nails",
  tagline: "Beauty with details",
  description:
    "Estudio de uñas en casa en Las Américas, Panamá. Esmaltado en gel, Rubber, Builder Gel, Soft Gel y Poly Gel con atención personalizada y diseños a tu gusto.",

  /** Idioma y moneda para mostrar precios. */
  locale: "es-PA",
  currency: "USD",

  /** Abono para reservar (se descuenta del total el día de la cita). */
  deposit: 5,

  phone: {
    display: "+507 6351-6927",
    /** Formato internacional sin espacios para el enlace tel: */
    tel: "+50763516927",
  },

  whatsapp: {
    /** Número internacional SOLO con dígitos (código de país + número), sin "+" ni espacios. */
    number: "50763516927",
    defaultMessage: "¡Hola Mually Nails! Me gustaría programar una cita.",
  },

  /** Correo público. Vacío = no se muestra. */
  email: "",

  address: {
    /** No se publica la dirección exacta: se envía por WhatsApp al confirmar la cita. */
    street: "Barriada Las Américas",
    city: "",
    region: "Panamá",
    postalCode: "",
    country: "PA",
    note: "Te envío la ubicación exacta por WhatsApp al confirmar tu cita.",
    /** Vacío = no se muestra mapa (la ubicación exacta se comparte por WhatsApp). */
    mapsQuery: "",
  },

  /** Calendario público de Google con los días disponibles (resaltados en rosa). */
  availabilityCalendarUrl: "https://calendar.google.com/calendar/embed?src=mually.co%40gmail.com&color=%239fe1e7",

  /** No hay horario fijo: se atiende con previa cita. */
  schedule: {
    title: "Con previa cita",
    text: "Según la disponibilidad del calendario.",
  },

  booking: {
    /** Momentos del día que la clienta puede preferir (no son un horario fijo). */
    timePreferences: ["Mañana", "Tarde", "Noche"],
    /** Con cuántos días de anticipación máxima se puede pedir cita. */
    maxDaysAhead: 60,
  },

  socials: [{ name: "Instagram", url: "https://www.instagram.com/mually.nails/", handle: "@Mually.Nails" }] as const,

  /** Proyecto hermano de la dueña. */
  sister: { name: "Mually.Co", url: "http://mually.co", text: "Papelería creativa y personal shopper desde U.S." },
};

export type SocialName = (typeof business.socials)[number]["name"];

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cotiza", label: "Cotiza" },
  { href: "#galeria", label: "Galería" },
  { href: "#nosotros", label: "Sobre mí" },
  { href: "#politicas", label: "Políticas" },
  { href: "#contacto", label: "Contacto" },
];
