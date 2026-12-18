import type { Metadata } from "next";
import SolarBlogArticleClient from "@/components/editorial/SolarBlogArticleClient";
import { BLOG_ARTICLE_MAP } from "@/lib/data/solarCamerasContent";

const article = BLOG_ARTICLE_MAP["wifi-vs-4g-gps-bateria-solar"];

export const metadata: Metadata = {
  title: `${article.title} | Blog ATOMIC`,
  description: article.excerpt,
  openGraph: {
    title: article.title,
    description: article.excerpt,
    images: [{ url: article.image }],
  },
};

export default function WifiVs4gGpsSolarBlogPage() {
  return <SolarBlogArticleClient article={article} />;
}
