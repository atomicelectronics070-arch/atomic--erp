import type { Metadata } from "next";
import SolarBlogArticleClient from "@/components/editorial/SolarBlogArticleClient";
import { BLOG_ARTICLE_MAP } from "@/lib/data/solarCamerasContent";

const article = BLOG_ARTICLE_MAP["camaras-solares-conjuntos-edificios"];

export const metadata: Metadata = {
  title: `${article.title} | Blog ATOMIC`,
  description: article.excerpt,
  openGraph: {
    title: article.title,
    description: article.excerpt,
    images: [{ url: article.image }],
  },
};

export default function CamarasSolaresConjuntosBlogPage() {
  return <SolarBlogArticleClient article={article} />;
}
