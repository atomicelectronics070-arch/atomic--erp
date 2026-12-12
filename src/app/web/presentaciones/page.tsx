import type { Metadata } from "next";
import PresentacionesHubClient from "@/components/presentations/PresentacionesHubClient";

export const metadata: Metadata = {
  title: "Presentaciones de Productos | Tienda ATOMIC Ecuador",
  description:
    "Accede a nuestras 6 presentaciones comerciales verificadas con catálogo en tiempo real y exportación PDF.",
};

export default function WebPresentacionesPage() {
  return <PresentacionesHubClient basePath="/web/presentaciones" />;
}
