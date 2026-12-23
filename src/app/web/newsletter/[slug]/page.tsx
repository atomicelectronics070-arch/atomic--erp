import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolarNewsletterClient from "@/components/editorial/SolarNewsletterClient";
import AnkerSolixNewsletterClient from "@/components/editorial/AnkerSolixNewsletterClient";
import ServiceNewsletterClient from "@/components/editorial/ServiceNewsletterClient";
import {
  NEWSLETTER_EDITION_MAP,
  SOLAR_NEWSLETTER_EDITIONS,
} from "@/lib/data/solarCamerasContent";
import { ANKER_C300_NEWSLETTER_EDITION } from "@/lib/data/ankerSolixC300Content";
import {
  SERVICES_NEWSLETTER_EDITIONS,
  SERVICES_NEWSLETTER_MAP,
} from "@/lib/data/serviciosCatalog";

export function generateStaticParams() {
  return [
    ...SERVICES_NEWSLETTER_EDITIONS.map((e) => ({ slug: e.slug })),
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
  const serviceEdition = SERVICES_NEWSLETTER_MAP[slug];
  if (serviceEdition) {
    return {
      title: `${serviceEdition.title} | #NEWSLETTER ATOMIC`,
      description: serviceEdition.seoDescription || serviceEdition.summary,
      alternates: {
        canonical: `https://atomiccotizador.shop/web/newsletter/${serviceEdition.slug}`,
      },
      openGraph: {
        title: serviceEdition.subjectLine,
        description: serviceEdition.previewText,
        images: [{ url: serviceEdition.image }],
      },
    };
  }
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
  if (SERVICES_NEWSLETTER_MAP[slug]) {
    return <ServiceNewsletterClient edition={SERVICES_NEWSLETTER_MAP[slug]} />;
  }
  if (slug === ANKER_C300_NEWSLETTER_EDITION.slug) {
    return <AnkerSolixNewsletterClient />;
  }
  const edition = NEWSLETTER_EDITION_MAP[slug];
  if (!edition) {
    notFound();
  }
  return <SolarNewsletterClient edition={edition} />;
}
