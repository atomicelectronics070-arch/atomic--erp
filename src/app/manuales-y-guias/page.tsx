import type { Metadata } from "next";
import ManualesClient from "./ManualesClient";

export const metadata: Metadata = {
    title: "Manuales, Guías y Fichas Técnicas | ATOMIC Ecuador",
    description:
        "Repositorio oficial de manuales ZKTeco ATOMIC, guías visuales ZKBio Zlink, fichas técnicas y videos tutoriales de soporte.",
};

export const dynamic = "force-static";

export default function ManualesYGuiasPage() {
    return <ManualesClient />;
}
