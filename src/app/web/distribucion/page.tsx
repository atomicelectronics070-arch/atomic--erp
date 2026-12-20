import type { Metadata } from "next";
import DistribucionDualClient from "@/components/landings/DistribucionDualClient";

export const metadata: Metadata = {
  title: "Distribución ATOMIC | E-Commerce & Computación MultiTecnología V&V",
  description:
    "División oficial de Distribución ATOMIC en dos categorías claras: 1) Catálogo E-Commerce (320 productos alta rotación) y 2) Computación & Repuestos MultiTecnología V&V.",
};

export default function DistribucionPage() {
  return <DistribucionDualClient />;
}
