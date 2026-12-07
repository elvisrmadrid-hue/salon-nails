import { business } from "@/data/business";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/links";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Quote } from "@/components/sections/Quote";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Policies } from "@/components/sections/Policies";
import { Testimonials } from "@/components/sections/Testimonials";
import { Booking } from "@/components/sections/Booking";

// Datos estructurados para buscadores (schema.org/NailSalon).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: business.name,
  slogan: business.tagline,
  description: business.description,
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  telephone: business.phone.tel,
  ...(business.email ? { email: business.email } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressRegion: business.address.region,
    addressCountry: business.address.country,
  },
  // Sin horario de apertura: se atiende con previa cita.
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, description: s.description },
    ...(s.price === null ? {} : { price: s.price, priceCurrency: business.currency }),
  })),
  sameAs: business.socials.map((s) => s.url),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Services />
      <Quote />
      <Gallery />
      <About />
      <Policies />
      <Testimonials />
      <Booking />
    </>
  );
}
