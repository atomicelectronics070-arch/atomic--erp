import type { Metadata } from "next";
import SolarCamerasLandingClient from "@/components/landings/SolarCamerasLandingClient";

export const metadata: Metadata = {
  title: "Cámaras Solares Wi-Fi & 4G sin Cables Eléctricos | ATOMIC Ecuador",
  description:
    "Cámaras autónomas con panel solar para conjuntos, edificios, casas y zonas sin Wi-Fi. Tapo Solar ($105), Tapo C610 2K 360° ($110 · Cód. 10141), Kit Tuya 30m ($135) y EZVIZ EB8 4G + GPS ($255 + IVA · Cód. 12996). Visita técnica gratis en Quito.",
  openGraph: {
    title: "Cámaras Solares Autónomas Wi-Fi & 4G | ATOMIC Solutions Ecuador",
    description:
      "Vigilancia sin cables eléctricos ni mensualidades para conjuntos habitacionales, edificios y hogares.",
    images: [{ url: "/images/camaras-solares/hero-conjuntos-solar.jpg" }],
  },
};

export default function CamarasSolaresLandingPage() {
  return <SolarCamerasLandingClient variant="standard" />;
}
