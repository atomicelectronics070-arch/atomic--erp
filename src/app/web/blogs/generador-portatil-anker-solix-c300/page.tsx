import type { Metadata } from "next";
import AnkerSolixBlogClient from "@/components/editorial/AnkerSolixBlogClient";
import { ANKER_C300_BLOG_ARTICLE } from "@/lib/data/ankerSolixC300Content";

export const metadata: Metadata = {
  title: `${ANKER_C300_BLOG_ARTICLE.title} | Blog ATOMIC`,
  description: ANKER_C300_BLOG_ARTICLE.excerpt,
  openGraph: {
    title: ANKER_C300_BLOG_ARTICLE.title,
    description: ANKER_C300_BLOG_ARTICLE.excerpt,
    images: [{ url: ANKER_C300_BLOG_ARTICLE.image }],
  },
};

export default function AnkerSolixC300BlogPage() {
  return <AnkerSolixBlogClient />;
}
