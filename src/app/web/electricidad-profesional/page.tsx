import type { Metadata } from "next";
import ElectricidadLandingClient from "@/components/servicios/ElectricidadLandingClient";

export const metadata: Metadata = {
  title:
    "Electricidad Profesional en Ecuador (Quito, Guayaquil, Manta) | Tableros, Breakers, Acometidas | ATOMIC",
  description:
    "Servicios Técnicos y Retoque ATOMIC: Electricidad Profesional en Quito, Guayaquil y Manta. Instalaciones residenciales y comerciales, reparación de cortocircuitos, tableros, breakers, acometidas e iluminación. Presupuesto Gratis · CONSULTAR.",
  keywords: [
    "electricidad profesional ecuador",
    "electricista profesional quito guayaquil manta",
    "instalacion de tableros electricos y breakers ecuador",
    "reparacion de fallas y cortocircuitos ecuador",
    "acometidas electricas residenciales comerciales ecuador",
  ],
  alternates: {
    canonical: "https://atomiccotizador.shop/web/electricidad-profesional",
  },
  openGraph: {
    title: "Electricidad Profesional ATOMIC • Quito, Guayaquil, Manta y Todo Ecuador",
    description:
      "Instalaciones residenciales/comerciales, tableros, breakers, acometidas y fallas con respaldo en ingeniería. Trabajo 100% Garantizado.",
    images: [{ url: "/images/servicios/electricidad-profesional.jpg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Electricidad Profesional ATOMIC Ecuador",
  serviceType: "Servicios Técnicos y Retoque · Ingeniería e Instalaciones Eléctricas",
  provider: {
    "@type": "Organization",
    name: "ATOMIC Ingeniería & Servicios Ecuador",
    telephone: "+593969043453",
    url: "https://atomiccotizador.shop",
  },
  areaServed: ["Quito", "Guayaquil", "Manta", "Ecuador"],
  description:
    "Instalaciones eléctricas residenciales y comerciales, tableros, breakers, acometidas, iluminación y reparación de cortocircuitos con presupuesto gratis (CONSULTAR).",
};

export default function ElectricidadProfesionalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ElectricidadLandingClient />
    </>
  );
}
