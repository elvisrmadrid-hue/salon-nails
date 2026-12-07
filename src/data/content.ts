/**
 * Textos de la página. Basados en el sitio de Google de Mually Nails; edítalos libremente.
 */

export type HighlightIcon = "heart" | "shield" | "sparkle" | "brush" | "clock";

export const hero = {
  eyebrow: "@Mually.Nails · Nail studio en Las Américas",
  titleStart: "Luce y siéntete",
  titleAccent: "cómoda",
  titleEnd: "con lo que te gusta.",
  description:
    "Un tiempo guardado para ti. Esmaltado en gel, Rubber, Builder Gel, Soft Gel y Poly Gel en un espacio tranquilo, con atención personalizada y diseños a tu medida.",
  badgeTitle: "Con previa cita",
  badgeText: "Agenda el día que mejor te quede",
};

export const valueProps: { icon: HighlightIcon; title: string; text: string }[] = [
  { icon: "heart", title: "Atención personalizada", text: "Un espacio en casa preparado para recibirte con calma." },
  { icon: "sparkle", title: "Especialista en Builder Gel", text: "Refuerzo y estructura para tu uña natural." },
  { icon: "clock", title: "Con previa cita", text: "Escríbeme y agendamos según la disponibilidad del calendario." },
  { icon: "brush", title: "Diseños a tu gusto", text: "French, ojo de gato, piedrería, stickers y más." },
];

export const calculator = {
  eyebrow: "Cotiza tu servicio",
  title: "Descubre cuánto costaría tu próximo set",
  description: "Tu momento de consentirte comienza aquí.",
  disclaimer: "Precio estimado sujeto a confirmación al revisar el servicio.",
};

export const about = {
  eyebrow: "Sobre mí",
  title: "Bienvenida a mi pequeño espacio creativo",
  paragraphs: [
    "¡Hola! Soy Ally. Trabajo desde casa, donde preparé un espacio especial para recibirte y dedicarte el tiempo que mereces.",
    "He tomado cursos de uñas y sigo formándome para perfeccionar mi técnica en cada set. Gracias por apoyar mi pequeño negocio: ¡será un gusto atenderte!",
  ],
  signature: "Ally",
  highlights: [
    "Espacio en casa preparado para recibirte.",
    "Formación continua en técnicas y sistemas de uñas.",
    "Builder Gel: mi sistema favorito para fortalecer tu uña natural.",
    "Diseños personalizados según tu estilo.",
  ],
};

export const policies = {
  eyebrow: "Políticas",
  title: "Para que ambas tengamos la mejor experiencia",
  description: "Por favor, léelas antes de agendar tu cita ❤",
  items: [
    {
      title: "Reserva tu cita",
      points: [
        "Para asegurar tu espacio se requiere un abono de USD 5.00.",
        "El abono se descuenta del total del servicio el día de tu cita.",
        "Tu cita queda confirmada una vez realizado el abono.",
      ],
    },
    {
      title: "Cancelaciones y cambios",
      points: [
        "Cancela o reprograma con al menos 24 horas de anticipación.",
        "Los cambios de fecha dependen de la disponibilidad.",
        "Si cancelas el mismo día, el abono no es reembolsable.",
      ],
    },
    {
      title: "Puntualidad",
      points: [
        "Hay 15 minutos de tolerancia.",
        "Pasado ese tiempo, la cita puede cancelarse si el espacio se necesita para otra clienta, y el abono no se devuelve.",
        "Si vas a llegar tarde, avísame con anticipación.",
      ],
    },
    {
      title: "Condiciones de las uñas",
      points: [
        "No se realizan servicios en uñas con hongos u onicomicosis, paroniquia infecciosa o verrugas.",
        "En esos casos puedo negar el servicio y te recomendaré una evaluación profesional.",
      ],
    },
  ],
};

export const galleryCta = {
  title: "¿Tienes un diseño en mente?",
  text: "Envíame tu foto de inspiración por WhatsApp y te asesoro sobre el sistema, el tiempo y el precio.",
  whatsappMessage: "¡Hola Mually Nails! Tengo un diseño de uñas en mente y me gustaría recibir asesoría.",
};
