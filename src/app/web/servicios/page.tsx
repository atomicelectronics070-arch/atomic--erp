import type { Metadata } from "next";
import ServiciosHubClient from "@/components/servicios/ServiciosHubClient";

export const metadata: Metadata = {
  title:
    "Servicios Profesionales en Ecuador | Servicios Digitales, Outsourcing, Técnicos y Retoque | ATOMIC",
  description:
    "División de Servicios ATOMIC Ecuador: Servicios Digitales (Creación de Contenido para Negocios), Servicios Outsourcing Corporativo y Servicios Técnicos y Retoque (Electricidad Profesional y Albañilería en Quito, Guayaquil, Manta). Presupuesto CONSULTAR.",
  keywords: [
    "servicios digitales ecuador",
    "servicios outsourcing ecuador",
    "servicios tecnicos y retoque ecuador",
    "electricidad profesional quito guayaquil manta",
    "albanileria profesional ecuador",
    "creacion de contenido para negocios ecuador",
  ],
  openGraph: {
    title: "Servicios ATOMIC Ecuador · Digitales, Outsourcing, Técnicos y Retoque",
    description:
      "Cobertura coordinada con especialistas en planeación, industria e ingeniería en Quito, Guayaquil, Manta y todo Ecuador.",
    images: [{ url: "/images/servicios/electricidad-profesional.jpg" }],
  },
};

export default function WebServiciosPage() {
  return <ServiciosHubClient />;
}
