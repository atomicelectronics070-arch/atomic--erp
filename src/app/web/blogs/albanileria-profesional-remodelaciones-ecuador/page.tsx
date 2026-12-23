import type { Metadata } from "next";
import ServiceBlogArticleClient from "@/components/editorial/ServiceBlogArticleClient";
import { SERVICES_BLOG_MAP } from "@/lib/data/serviciosCatalog";

const article =
  SERVICES_BLOG_MAP["albanileria-profesional-remodelaciones-ecuador"];

export const metadata: Metadata = {
  title: article.seoTitle,
  description: article.seoDescription,
  keywords: article.seoKeywords,
  alternates: {
    canonical: `https://atomiccotizador.shop/web/blogs/${article.slug}`,
  },
  openGraph: {
    type: "article",
    title: article.seoTitle,
    description: article.seoDescription,
    images: [{ url: article.image }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: article.title,
      description: article.seoDescription,
      image: `https://atomiccotizador.shop${article.image}`,
      author: { "@type": "Organization", name: "ATOMIC Obra & Ingeniería Ecuador" },
      publisher: { "@type": "Organization", name: "ATOMIC Ecuador" },
      inLanguage: "es-EC",
    },
    {
      "@type": "FAQPage",
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function AlbanileriaProfesionalBlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceBlogArticleClient article={article} />
    </>
  );
}
