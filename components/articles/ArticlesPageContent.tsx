"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getArticlesByDate, type Article } from "@/lib/articles";

const allArticles = getArticlesByDate();

function getReadingTime(article: Article) {
  const words = article.body
    .map((block) => {
      if ("text" in block) return block.text;
      if ("items" in block) return block.items.join(" ");
      return "";
    })
    .join(" ")
    .split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 200));
}

function ArticleImage({
  article,
  className = "",
  fit = "cover",
}: {
  article: Article;
  className?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div className={`relative overflow-hidden bg-neutral-100 ${className}`}>
      {article.coverImage ? (
        <Image
          src={article.coverImage.src}
          alt={article.coverImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-neutral-500">
          Article image
        </div>
      )}
    </div>
  );
}

export default function ArticlesPageContent() {
  const [search, setSearch] = useState("");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const filteredArticles = allArticles.filter((article) => {
    const searchText = [
      article.title,
      article.topic,
      article.dek,
      ...article.authors,
    ]
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.toLowerCase());
  });

  const featuredArticle =
    filteredArticles.length > 0
      ? filteredArticles[featuredIndex % filteredArticles.length]
      : null;

  const latestArticles = featuredArticle
    ? filteredArticles.filter(
        (article) => article.slug !== featuredArticle.slug
      )
    : [];

  function changeFeatured(direction: number) {
    setFeaturedIndex((current) => {
      return (
        (current + direction + filteredArticles.length) %
        filteredArticles.length
      );
    });
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-4 pb-16 pt-8 text-neutral-900 sm:px-6 md:px-10">
      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADING */}
        <section className="mb-6">
          <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
            Articles
          </h1>

          <div className="mt-3 flex justify-center sm:justify-end">
            <a
              href="https://dema-logue.beehiiv.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline underline-offset-4 hover:text-red-600"
            >
              Subscribe to the DEMALOGUE
            </a>
          </div>
        </section>

        {/* SEARCH BAR */}
        <section className="mb-8">
          <label htmlFor="article-search" className="sr-only">
            Search articles
          </label>

          <input
            id="article-search"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setFeaturedIndex(0);
            }}
            placeholder="Search the DEMALOGUE..."
            className="w-full border-2 border-neutral-900 bg-white px-3 py-3 text-sm outline-none placeholder:text-neutral-500 focus:border-red-600"
          />
        </section>

        {/* FEATURED ARTICLES */}
        {featuredArticle ? (
          <section className="mb-12">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Featured Articles
              </h2>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => changeFeatured(-1)}
                  aria-label="Previous featured article"
                  className="flex h-9 w-9 items-center justify-center border border-neutral-900 bg-white text-lg hover:bg-neutral-100"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => changeFeatured(1)}
                  aria-label="Next featured article"
                  className="flex h-9 w-9 items-center justify-center border border-neutral-900 bg-white text-lg hover:bg-neutral-100"
                >
                  →
                </button>
              </div>
            </div>

            {/* IMAGE ON TOP, TEXT UNDERNEATH */}
            <Link
              href={`/articles/${featuredArticle.slug}`}
              className="group block overflow-hidden rounded-[24px] border-2 border-neutral-900 bg-white transition-shadow hover:shadow-lg"
            >
              {/* FULL ARTICLE IMAGE */}
              <ArticleImage
                article={featuredArticle}
                fit="contain"
                className="aspect-[16/9] w-full"
              />

              {/* ARTICLE INFORMATION */}
              <div className="p-5 sm:p-7">
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-red-700">
                  {featuredArticle.topic}
                </span>

                <h3 className="text-2xl font-semibold leading-tight text-neutral-900 transition-colors group-hover:text-red-700 sm:text-3xl">
                  {featuredArticle.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {featuredArticle.dek}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-4 text-xs text-neutral-600 sm:text-sm">
                  <span>{featuredArticle.authors.join(", ")}</span>

                  <span>
                    {getReadingTime(featuredArticle)} min read ·{" "}
                    {featuredArticle.dateLabel}
                  </span>
                </div>
              </div>
            </Link>

            <p className="mt-3 text-center text-xs text-neutral-500">
              {featuredIndex + 1} of {filteredArticles.length} articles
            </p>
          </section>
        ) : (
          <p className="mb-12 border border-neutral-300 bg-white p-6 text-center text-sm">
            No articles found. Try another search.
          </p>
        )}

        {/* LATEST ARTICLES */}
        {latestArticles.length > 0 && (
          <section>
            <h2 className="mb-2 text-2xl font-semibold">
              Latest Articles
            </h2>

            <p className="mb-6 text-sm text-neutral-600">
              Explore the latest stories, insights and updates from DEMALOGUE.
            </p>

            <div className="space-y-5">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="flex gap-4 border-b border-neutral-300 pb-5 transition-opacity hover:opacity-75"
                >
                  <ArticleImage
                    article={article}
                    className="h-28 w-28 shrink-0 sm:h-36 sm:w-44"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-red-700">
                      {article.topic}
                    </span>

                    <h3 className="line-clamp-3 text-base font-semibold leading-snug sm:text-lg">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-xs text-neutral-600">
                      {article.authors.join(", ")}
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      {getReadingTime(article)} min read ·{" "}
                      {article.dateLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}