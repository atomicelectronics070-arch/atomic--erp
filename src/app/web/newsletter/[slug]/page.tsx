import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolarNewsletterClient from "@/components/editorial/SolarNewsletterClient";
import AnkerSolixNewsletterClient from "@/components/editorial/AnkerSolixNewsletterClient";
import {
  NEWSLETTER_EDITION_MAP,
  SOLAR_NEWSLETTER_EDITIONS,
} from "@/lib/data/solarCamerasContent";
import { ANKER_C300_NEWSLETTER_EDITION } from "@/lib/data/ankerSolixC300Content";

export function generateStaticParams() {
  return [
    ...SOLAR_NEWSLETTER_EDITIONS.map((e) => ({ slug: e.slug })),
    { slug: ANKER_C300_NEWSLETTER_EDITION.slug },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const edition =
    slug === ANKER_C300_NEWSLETTER_EDITION.slug
      ? ANKER_C300_NEWSLETTER_EDITION
      : NEWSLETTER_EDITION_MAP[slug];
  if (!edition) {
    return { title: "Boletín no encontrado | ATOMIC Newsletter" };
  }
  return {
    title: `${edition.title} | #NEWSLETTER ATOMIC`,
    description: edition.summary,
    openGraph: {
      title: edition.subjectLine,
      description: edition.previewText,
      images: [{ url: edition.image }],
    },
  };
}

export default async function NewsletterEditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === ANKER_C300_NEWSLETTER_EDITION.slug) {
    return <AnkerSolixNewsletterClient />;
  }
  const edition = NEWSLETTER_EDITION_MAP[slug];
  if (!edition) {
    notFound();
  }
  return <SolarNewsletterClient edition={edition} />;
}
