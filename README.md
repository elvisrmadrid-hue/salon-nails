# Mually Nails — sitio web

Página web de una sola página para **Mually Nails** (estudio de uñas en casa, barriada Las Américas, Panamá): inicio, servicios, **calculadora de precios**, galería, sobre mí, políticas, opiniones y citas por WhatsApp.

Publicado en Vercel: <https://salon-nails-delta.vercel.app/> (rama `main`).

> ⚠️ Mientras `demoMode` esté en `true` (en `src/data/business.ts`), el sitio muestra un aviso de "algunos precios, fotos y opiniones son de ejemplo" y pide a los buscadores que **no** lo indexen.

## Versiones del diseño

| Rama / etiqueta | Qué contiene |
| --- | --- |
| `main` | Lo que está publicado en Vercel |
| `rediseno-mually` | Diseño nuevo de Mually Nails (calculadora, paleta durazno/crema/vino). Vista previa: <https://salon-nails-git-rediseno-mually-walden6.vercel.app/> |
| `diseno-original` · etiqueta `v1-diseno-original` | Diseño anterior ("Rosé Nail Studio"), guardado para poder volver a él |

## Tecnologías

| Paquete | Versión | Uso |
| --- | --- | --- |
| Next.js (App Router) | 16.5 | Framework |
| React | 19 | UI |
| TypeScript | 5.x | Tipado |
| Tailwind CSS | 3.4 | Estilos |
| ESLint | 9 | Revisión de código |

Los iconos son SVG en línea y las fuentes (Cormorant Garamond y Jost, licencia OFL) están incluidas en `src/assets/fonts/`.

**Requisito:** Node.js **20.9 o superior**.

## Instalación y ejecución

```bash
npm install          # instala las dependencias
npm run dev          # modo desarrollo → http://localhost:3000
npm run build        # compila para producción
npm start            # sirve la versión compilada → http://localhost:3000
npm run lint         # revisa el código con ESLint
npm run typecheck    # revisa los tipos de TypeScript
```

## Dónde se cambia cada cosa

Todo el contenido editable está en `src/data/`:

| Archivo | Qué contiene |
| --- | --- |
| `business.ts` | Nombre, lema, teléfono, **WhatsApp**, ubicación, horario ("Con previa cita"), abono, Instagram, enlace al calendario de disponibilidad y **`demoMode`** |
| `services.ts` | Los 5 sistemas (Esmaltado Gel, Rubber, Builder Gel, Soft Gel, Poly Gel): descripción, foto y **precio** |
| `pricing.ts` | Calculadora: **tipos de manicura** y **extras** (retiro, diseño, piedrería, sticker, French, ojo de gato, largo) |
| `content.ts` | Textos del inicio, calculadora, "Sobre mí", **políticas** y galería |
| `gallery.ts` | Fotos de la galería |
| `testimonials.ts` | Opiniones de clientas |

### Precios y contenido de ejemplo

Los precios de manicura, sistemas y extras son los reales de la calculadora de Mually Nails (Google Apps Script). Para un servicio sin precio definido, pon `price: null`: la web mostrará "Precio por estimar" y no lo incluirá en la calculadora.

Lo provisional se muestra en la web con una etiqueta:

- `gallery.ts`: fotos de Unsplash (`isExample: true`), con la etiqueta "Ejemplo · Precio por estimar". Son propuestas de próximos diseños. Las fotos "Ojo de gato" y "French en una uña" son trabajos reales.
- `testimonials.ts`: las tres opiniones.
- Rubber y Poly Gel aún no tienen foto propia y muestran una ilustración. La foto de Poly Gel del sitio de Google no se usa porque tiene la marca de agua de otra artista.

Cuando todo sea real, pon `demoMode: false` en `business.ts`.

### Imágenes

- Logo: `src/assets/brand/logo-mually.png` (completo) y `monograma-mually.png` (solo la "M"), con fondo transparente.
- Íconos de la pestaña: `src/app/icon.png` y `src/app/apple-icon.png`.
- Imagen para compartir en redes: `public/og-image.jpg` (1200×630).
- Fotos: `src/assets/images/`. Para añadir trabajos reales, copia la foto ahí e impórtala en `gallery.ts`. Conviene usar fotos de al menos 1200 px de ancho.

### Colores y tipografías

- Colores en `tailwind.config.ts`: `blush` = vino (principal: `blush-700` #72202d), `nude` = durazno (fondo: `nude-200` #f3e0d4), `cream` = tarjetas.
- Tipografías en `src/app/layout.tsx`.

## Calculadora "Cotiza tu servicio"

Funciona en el navegador, sin servidor y sin costo. La clienta elige manicura y sistema, y suma los extras que quiera. Al completar los dos primeros pasos ve el total, el desglose y un botón **"Agendar por WhatsApp"**: abre un mensaje con toda la cotización ya escrita. Los botones "Cotizar" de las tarjetas de servicios preseleccionan el sistema.

## Formulario de citas

Pide nombre, teléfono, servicio, fecha y horario preferido (mañana, tarde o noche). No hay horario fijo porque se atiende con previa cita.

- **Sin configuración (opción gratuita, la actual):** al enviar, se abre WhatsApp con la solicitud ya escrita.
- **Con webhook:** si defines `RESERVAS_WEBHOOK_URL` en las variables de entorno de Vercel, cada solicitud se envía como `POST` JSON a esa URL. Puede ser Make, Zapier, n8n o un Google Apps Script que la guarde en Google Sheets. Después de cambiar la variable, vuelve a desplegar.

## Publicación (Vercel)

Vercel está conectado al repositorio de GitHub `elvisrmadrid-hue/salon-nails`:

- Cada push a una rama que no es `main` crea una **vista previa** con su propia URL.
- Cada push a `main` actualiza el sitio publicado.

Nota: el plan gratuito de Vercel (Hobby) es para uso personal y no comercial. Si el negocio crece, conviene pasar a Pro o mudarse a un hosting gratuito que permita uso comercial.

## Estructura

```
src/
├─ app/                    # layout, página, estilos, API de reservas, íconos, sitemap, robots
├─ components/
│  ├─ layout/              # Header, Footer, Logo, SocialLinks, WhatsAppFloat
│  ├─ sections/            # Hero, Services, Quote, Gallery, About, Policies, Testimonials, Booking
│  ├─ quote/               # PriceCalculator, QuoteServiceLink
│  ├─ booking/             # BookingForm, ContactInfo
│  └─ ui/                  # Button, SectionHeading, Icons, ExampleBadge…
├─ data/                   # ← contenido editable del negocio
├─ lib/                    # cálculo de la cotización, horarios, validación, enlaces y eventos
└─ assets/                 # logo, fotos y fuentes
```
