import type { Metadata } from "next";
import PresentacionesHubClient from "@/components/presentations/PresentacionesHubClient";

export const metadata: Metadata = {
  title: "Presentaciones de Productos | ATOMIC Solutions Ecuador",
  description:
    "Presentaciones ejecutivas por línea de negocio: Seguridad Electrónica, Energía Solar y Generadores, Iluminación, Hogar, Importación Dual (Repuestos PC & Lote Retail) y Desarrollo Web, IA & ERP Modular.",
};

export default function PresentacionesPage() {
  return <PresentacionesHubClient basePath="/presentaciones" />;
}
