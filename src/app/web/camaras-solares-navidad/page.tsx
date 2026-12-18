import type { Metadata } from "next";
import SolarCamerasLandingClient from "@/components/landings/SolarCamerasLandingClient";

export const metadata: Metadata = {
  title: "¡Regala Seguridad Esta Navidad! Cámaras Solares desde $105 | ATOMIC Ecuador",
  description:
    "Ofertas navideñas en cámaras con panel solar para proteger hogares, conjuntos y edificios antes del feriado: Tapo Solar ($105), Tapo C610 Kit 360° ($110 · Cód. 10141), Kit Wi-Fi Tuya 30m ($135) y EZVIZ EB8 4G LTE + GPS ($255 + IVA).",
  openGraph: {
    title: "Edición Navidad: Cámaras de Seguridad con Panel Solar | ATOMIC Ecuador",
    description:
      "Regala tranquilidad 24/7 sin cables eléctricos. Visita técnica gratis dentro de Quito y envíos nacionales.",
    images: [{ url: "/images/camaras-solares/hero-navidad-solar.jpg" }],
  },
};

export default function CamarasSolaresNavidadLandingPage() {
  return <SolarCamerasLandingClient variant="christmas" />;
}
