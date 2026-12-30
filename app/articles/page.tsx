import type { Metadata } from "next"; 
import ArticlesPageContent from "@/components/demalogue/ArticlesPageContent";

export const metadata: Metadata = {
    title: "Articles",
    description: 
        "Explore the latest insights, trends, and stories from the world of business and technology. The DEMALOGUE covers a wide range of topics, keeping you informed on club event and the latest developments in business and technology.",
}; 

type ArticlesPageProps = {
    searchParams: { q?: string | string[] };
}; 

type ArticlePageProps = {
    searchParams: { q?: string | string[] }; 
};

export default function ArticlesPage ({ searchParams }: ArticlesPageProps) {
    const q = typeof searchParams.q === "string" ? searchParams.q : ""; 
    return <ArticlesPageContent initialSearch={q} />;
}