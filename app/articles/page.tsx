import type { Metadata } from "next";
import ArticlesPageContent from "@/components/articles/ArticlesPageContent";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Explore the latest articles from DEMALOGUE, covering business, technology, AI, and innovation.",
};

export default function ArticlesPage() {
  return <ArticlesPageContent />;
}