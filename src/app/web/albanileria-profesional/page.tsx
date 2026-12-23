import type { Metadata } from "next";
import AlbanileriaLandingClient from "@/components/servicios/AlbanileriaLandingClient";

export const metadata: Metadata = {
  title:
    "Albañilería Profesional y Remodelaciones en Ecuador (Quito, Guayaquil, Manta) | ATOMIC",
  description:
    "Servicios Técnicos y Retoque ATOMIC: Albañilería Profesional en Quito, Guayaquil y Manta. Construcción y ampliaciones, muros, fachadas, bardas, enjarrados, pisos, azulejos y remodelaciones en general. Presupuesto Gratis · CONSULTAR.",
  keywords: [
    "albanileria profesional ecuador",
    "remodelaciones en general quito guayaquil manta",
    "construccion y ampliaciones ecuador",
    "colocacion de pisos y azulejos ecuador",
    "muros fachadas bardas enjarrados revoques ecuador",
  ],
  alternates: {
    canonical: "https://atomiccotizador.shop/web/albanileria-profesional",
  },
  openGraph: {
    title: "Albañilería Profesional ATOMIC • Quito, Guayaquil, Manta y Todo Ecuador",
    description:
      "Construcción, ampliaciones, muros, enjarrados, pisos y remodelaciones con supervisión en planeación e ingeniería. Trabajo 100% Garantizado.",
    images: [{ url: "/images/servicios/albanileria-profesional.jpg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Albañilería Profesional ATOMIC Ecuador",
  serviceType: "Servicios Técnicos y Retoque · Construcción, Acabados y Obra Civil",
  provider: {
    "@type": "Organization",
    name: "ATOMIC Obra & Ingeniería Ecuador",
    telephone: "+593969043453",
    url: "https://atomiccotizador.shop",
  },
  areaServed: ["Quito", "Guayaquil", "Manta", "Ecuador"],
  description:
    "Construcción y ampliaciones, muros, fachadas, bardas, enjarrados, pisos y azulejos, y remodelaciones en general con presupuesto gratis (CONSULTAR).",
};

export default function AlbanileriaProfesionalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AlbanileriaLandingClient />
    </>
  );
}
