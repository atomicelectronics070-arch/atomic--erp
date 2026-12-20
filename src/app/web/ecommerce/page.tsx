import type { Metadata } from "next";
import EcommerceCatalogClient from "@/components/landings/EcommerceCatalogClient";

export const metadata: Metadata = {
  title: "Distribución E-Commerce ATOMIC | 320 Productos Mayoristas & Retail",
  description:
    "Explora el catálogo completo de Distribución E-Commerce ATOMIC con 320 productos organizados de Hogar, Tecnología, Juguetes, Belleza, Mochilas y Herramientas.",
};

export default function EcommercePage() {
  return <EcommerceCatalogClient />;
}
