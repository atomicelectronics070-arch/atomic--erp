import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolarNewsletterClient from "@/components/editorial/SolarNewsletterClient";
import {
  NEWSLETTER_EDITION_MAP,
  SOLAR_NEWSLETTER_EDITIONS,
} from "@/lib/data/solarCamerasContent";

export function generateStaticParams() {
  return SOLAR_NEWSLETTER_EDITIONS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const edition = NEWSLETTER_EDITION_MAP[slug];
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
  const edition = NEWSLETTER_EDITION_MAP[slug];
  if (!edition) {
    notFound();
  }
  return <SolarNewsletterClient edition={edition} />;
}
