/**
 * Datos del negocio.
 *
 * Datos tomados de https://sites.google.com/view/muallynails (diciembre 2026).
 * Mientras `demoMode` sea `true`, el sitio muestra un aviso de que hay
 * precios y fotos de ejemplo y pide a los buscadores que no lo indexen.
 */

export type DayHours = {
  /** 0 = domingo, 1 = lunes, ... 6 = sábado (igual que Date.getDay()). */
  day: number;
  label: string;
  /** Formato 24 h "HH:MM". `null` = cerrado. */
  hours: { open: string; close: string } | null;
};

/** Horario flexible publicado: de 8:00 a 20:00, según disponibilidad. */
const flexible = { open: "08:00", close: "20:00" };

export const business = {
  /** Muestra avisos de "precios y fotos de ejemplo". Cámbialo a false cuando todo sea real. */
  demoMode: true,

  name: "Mually Nails",
  tagline: "Beauty with details",
  description:
    "Estudio de uñas en casa en Las Américas, Panamá. Esmaltado en gel, Builder Gel, Soft Gel y Poly Gel con atención personalizada y diseños a tu gusto.",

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

  hours: [
    { day: 1, label: "Lunes", hours: flexible },
    { day: 2, label: "Martes", hours: flexible },
    { day: 3, label: "Miércoles", hours: flexible },
    { day: 4, label: "Jueves", hours: flexible },
    { day: 5, label: "Viernes", hours: flexible },
    { day: 6, label: "Sábado", hours: flexible },
    { day: 0, label: "Domingo", hours: flexible },
  ] as DayHours[],

  booking: {
    /** Intervalo entre horarios disponibles en el formulario (minutos). */
    slotMinutes: 30,
    /** Última cita posible: X minutos antes del cierre. */
    lastSlotBeforeCloseMinutes: 90,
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
