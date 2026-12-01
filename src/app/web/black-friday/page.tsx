import type { Metadata } from "next";
import BlackFridayClient from "./BlackFridayClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Black Friday Stock Real de Oficina — ATOMIC Ecuador",
  description:
    "Liquidación Black Friday ATOMIC: 26 artículos reales de inventario en oficina listos para entrega inmediata. Cámaras Imou y Cinnado, Anker SOLIX C300X, Samsung Galaxy Tab A11, cerraduras Smart, ZKTeco SenseFace y más.",
  openGraph: {
    title: "Black Friday Stock Real de Oficina | ATOMIC Ecuador",
    description:
      "Piezas únicas y remate real de oficina con fotos reales verificadas: seguridad, control de acceso, cómputo y energía portátil.",
    images: ["/images/black-friday/IMG-20261130-WA0214.jpg"],
  },
};

export default function BlackFridayPage() {
  return <BlackFridayClient />;
}
