import type { Metadata } from "next";
import KalobeeWatchLandingClient from "@/components/landings/KalobeeWatchLandingClient";

export const metadata: Metadata = {
  title: "Smartwatch Kalobee Watch 4 PRO (SK38) Navidad $42 + 3 Correas | ATOMIC Ecuador",
  description:
    "Promoción Navideña: Kalobee Watch 4 PRO (Cód. ZF-1319) por $42 IVA incluido. Pantalla curva Super AMOLED, 3 pares de correas (Acero, Cuero, Silicona), batería de larga duración, llamadas Bluetooth, asistente IA, calculadora, recordatorios, alarmas, cámara remota, NFC y 2 años de garantía.",
  openGraph: {
    title: "¡El Regalo Perfecto! Smartwatch Kalobee Watch 4 PRO + 3 Correas · $42 IVA Inc.",
    description:
      "Batería de larga duración, cuerpo metálico, Super AMOLED y 2 años de garantía con envío a todo Ecuador.",
    images: [{ url: "/images/kalobee-watch-4-pro/kalobee-navidad-regalo-42.jpg" }],
  },
};

export default function KalobeeWatch4ProPage() {
  return <KalobeeWatchLandingClient />;
}
