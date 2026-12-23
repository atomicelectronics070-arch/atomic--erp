import type { Metadata } from "next";
import ContenidoNegociosLandingClient from "@/components/servicios/ContenidoNegociosLandingClient";

export const metadata: Metadata = {
  title:
    "Creación de Contenido para Negocios en Ecuador | Agencia ATOMIC (Reels, Menciones & Paquetes)",
  description:
    "Servicios Digitales ATOMIC: Agencia de Contenido para Negocios en Ecuador. Videos y Reels de alto impacto, menciones estratégicas, Plan Emprendedor, Crecimiento y Corporativo PRO. Tarifa CONSULTAR · 096 904 3453.",
  keywords: [
    "creacion de contenido para negocios ecuador",
    "agencia de contenido ecuador",
    "videos y reels para negocios quito guayaquil manta",
    "menciones estrategicas redes sociales ecuador",
    "servicios digitales atomic",
  ],
  alternates: {
    canonical: "https://atomiccotizador.shop/web/creacion-contenido-negocios",
  },
  openGraph: {
    title: "ATOMIC Agencia de Contenido • Creación de Contenido para Negocios Ecuador",
    description:
      "Impulsa tu marca con Reels de alto impacto, menciones estratégicas y acompañamiento comercial coordinado. Paquetes Emprendedor, Crecimiento y PRO.",
    images: [{ url: "/images/servicios/creacion-contenido-negocios.jpg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Creación de Contenido para Negocios — Agencia ATOMIC",
  serviceType: "Servicios Digitales y Producción Audiovisual Comercial",
  provider: {
    "@type": "Organization",
    name: "ATOMIC Ecuador",
    telephone: "+593969043453",
    url: "https://atomiccotizador.shop",
  },
  areaServed: ["Quito", "Guayaquil", "Manta", "Ecuador"],
  description:
    "Creación de contenido, Reels virales, menciones estratégicas y pauta digital con planes Emprendedor, Crecimiento y Corporativo PRO bajo tarifa CONSULTAR.",
};

export default function CreacionContenidoNegociosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContenidoNegociosLandingClient />
    </>
  );
}
