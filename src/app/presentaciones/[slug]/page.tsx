import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRESENTATION_MAP, PRESENTATIONS_LIST, PresentationSlug } from "@/lib/data/presentationsConfig";
import PresentationDetailClient from "@/components/presentations/PresentationDetailClient";

export function generateStaticParams() {
  return PRESENTATIONS_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cfg = PRESENTATION_MAP[slug as PresentationSlug];
  if (!cfg) {
    return { title: "Presentación no encontrada | ATOMIC" };
  }
  return {
    title: `${cfg.shortTitle} — Presentación Oficial | ATOMIC Solutions Ecuador`,
    description: cfg.heroPitch,
  };
}

export default async function PresentacionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalized = slug.toLowerCase() as PresentationSlug;
  if (!PRESENTATION_MAP[normalized]) {
    notFound();
  }
  return <PresentationDetailClient slug={normalized} basePath="/presentaciones" />;
}
