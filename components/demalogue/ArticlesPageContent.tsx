"use client"; 

import { useState } from "react"; 
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/demalogue/SearchBar";
import { getArticlesByDate, getReadingTime, type Article } from "@/lib/articles";

const FEATURED_COUNT = 3;
const allArticles = getArticlesByDate();

function ArticleImage({ 
    article,
    className = "", 
    fit = "cover", 
    sizes = "100vw",
}: {
    article: Article; 
    className?: string; 
    fit?: "cover" | "contain"; 
    sizes?: string;
}) { 
    return (
        <div className={`relative overflow-hidden bg-neutral-100 ${className}`}>
            {article.coverImage ? (
            <Image
              src={article.coverImage.src}
              alt={article.coverImage.alt}
              fill
              sizes={sizes}
              className={fit === "contain" ? "object-contain lg:object-cover" : "object-cover"}
            />
        ) : (
            <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                Article Image 
            </div>
         )}    
    </div>
    );
}

export default function ArticlesPageContent({ 
    initialSearch = "", 
}: {
    initialSearch?: string; 
}) {
    const [search, setSearch] = useState(initialSearch);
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

        return searchText.includes(search.trim().toLowerCase());
    });

    // when user is searching, carousel is hidden and each article match is listed 
    const isSearching = search.trim() != ""; 
    const featured = isSearching ? [] : filteredArticles.slice(0, FEATURED_COUNT);
    const latestArticles = isSearching ? filteredArticles : filteredArticles.slice(FEATURED_COUNT);
    const featuredArticle = featured[featuredIndex];

    function changeFeatured(direction: number) {
        // adding length first keeps the index positive before modulo operation, so we can wrap around
        setFeaturedIndex((current) => {
            return (
                (current + direction + featured.length) % 
                featured.length
            );
        });
    }

    return (
    <main className="min-h-screen bg-neutral-50 px-4 pb-16 pt-8 text-navy sm:px-6 md:px-10 lg:px-0 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-5xl lg:max-w-none">

        {/* PAGE HEADING */}
        <section className="mb-6 lg:mx-auto lg:mb-10 lg:flex lg:max-w-7xl lg:items-end lg:justify-between lg:px-16">
          <div>
            <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl lg:text-left lg:text-7xl lg:font-light">
              DEMALOGUE
            </h1>
            <p className="mt-4 hidden text-lg font-light lg:block">
              Read the DEMALOGUE
            </p>
          </div>

          <div className="mt-3 flex justify-center sm:justify-end">
            <a
              href="https://dema-logue.beehiiv.com/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline underline-offset-4 hover:text-red lg:font-mono lg:font-bold lg:uppercase lg:tracking-widest"
            >
              Subscribe to the DEMALOGUE
            </a>
          </div>
        </section>

        {/* SEARCH BAR */}
        <section className="mb-8">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setFeaturedIndex(0);
            }}
          />
        </section>

        {/* FEATURED ARTICLES */}
        {featuredArticle ? (
          <section className="mb-12 lg:mb-20">
            <div className="mb-3 flex items-center justify-between lg:mx-auto lg:mb-5 lg:max-w-7xl lg:px-16">
              <h2 className="text-xl font-semibold">
                Featured Articles
              </h2>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => changeFeatured(-1)}
                  aria-label="Previous featured article"
                  className="flex h-9 w-9 items-center justify-center border border-navy text-lg transition-colors duration-150 hover:bg-navy hover:text-neutral-50"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => changeFeatured(1)}
                  aria-label="Next featured article"
                  className="flex h-9 w-9 items-center justify-center border border-navy text-lg transition-colors duration-150 hover:bg-navy hover:text-neutral-50"
                >
                  →
                </button>
              </div>
            </div>

            {/* On Mobile: image on top, text underneath. Desktop: text over image. */}
            <Link
              href={`/articles/${featuredArticle.slug}`}
              className="group block overflow-hidden border-2 border-navy lg:relative lg:flex lg:min-h-[30rem] lg:items-end lg:border-x-0"
            >
              {/* FULL ARTICLE IMAGE */}
              <ArticleImage
                article={featuredArticle}
                fit="contain"
                className="aspect-[16/9] w-full lg:absolute lg:inset-0 lg:aspect-auto"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-r from-navy via-navy/90 to-navy/75 lg:block"
              />

              {/* ARTICLE INFORMATION */}
              <div className="p-5 sm:p-7 lg:relative lg:mx-auto lg:w-full lg:max-w-7xl lg:px-16 lg:py-12 lg:text-neutral-50">
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-red lg:font-mono lg:text-neutral-50">
                  {featuredArticle.topic}
                </span>

                <h3 className="text-2xl font-semibold leading-tight transition-colors duration-150 group-hover:text-red sm:text-3xl lg:max-w-4xl lg:text-5xl lg:font-bold lg:group-hover:text-neutral-200">
                  {featuredArticle.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base lg:mt-5 lg:max-w-2xl lg:text-lg lg:text-neutral-100">
                  {featuredArticle.dek}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-4 text-xs text-neutral-600 sm:text-sm lg:mt-8 lg:border-neutral-50/40 lg:font-mono lg:text-neutral-50">
                  <span>{featuredArticle.authors.join(", ")}</span>

                  <span>
                    {getReadingTime(featuredArticle)} min read ·{" "}
                    {featuredArticle.dateLabel}
                  </span>
                </div>
              </div>
            </Link>

            <p
              aria-live="polite"
              className="mt-3 text-center text-xs text-neutral-500"
            >
              {featuredIndex + 1} of {featured.length} featured articles
            </p>
          </section>
        ) : null}

        {filteredArticles.length === 0 ? (
          <p className="mb-12 border border-neutral-300 p-6 text-center text-sm lg:mx-16">
            No articles found.
          </p>
        ) : null}

        {/* LATEST ARTICLES */}
        {latestArticles.length > 0 && (
          <section className="lg:mx-auto lg:max-w-7xl lg:px-16">
            <h2 className="mb-2 text-2xl font-semibold lg:text-4xl lg:font-light">
              {isSearching ? "Search Results" : "Latest Articles"}
            </h2>

            <p className="mb-6 text-sm text-neutral-600">
              Explore the latest articles and updates from the DEMALOGUE.
            </p>

            <div className="space-y-5">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="group flex gap-4 border-b border-neutral-300 pb-5 lg:items-center lg:gap-8"
                >
                  <ArticleImage
                    article={article}
                    sizes="(min-width: 640px) 208px, 112px"
                    className="h-28 w-28 shrink-0 sm:h-36 sm:w-44 lg:h-32 lg:w-52"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-red lg:hidden">
                      {article.topic}
                    </span>

                    <h3 className="line-clamp-3 text-base font-semibold leading-snug transition-colors duration-150 group-hover:text-red sm:text-lg lg:text-2xl lg:font-bold">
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

                  <span className="hidden shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-red lg:block">
                    {article.topic}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
    

    /*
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
    */
    
    /* return ( 
        <main className="min-h-screen bg-neutral-50 px-4 pb-16 pt-8 text-navy sm:px-6 md:px-10
        lg:px-0 lg:pb-24 lg:pt-16">
            <div className="mx-auto max-w-5xl lg:max-w-none">

        */ /*{/* Page Heading *//*}
        <section className="mb-6 lg:mx-auto lg:mb-10 lg:flex lg:max-w-7xl lg:items-end lg:justify-between lg:px-16">
          <div>
            <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl lg:text-left lg:text-7xl lg:font-light">
              DEMALOGUE
            </h1>
            <p className="mt-4 hidden text-lg font-light lg:block">
              Read the latest articles from the DEMALOGUE
            </p>
          </div>

          <div className="mt-3 flex justify-center sm:justify-end">
            <a
              href="https://dema-logue.beehiiv.com/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline underline-offset-4 hover:text-red lg:font-mono lg:font-bold lg:uppercase lg:tracking-widest"
            >
              Subscribe to the DEMALOGUE
            </a>
          </div>
        </section>

        {/* Search Bar *//*}
        <section className="mb-8">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setFeaturedIndex(0);
            }}
          />
        </section>

        {/* Featured Articles *//*}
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

            {/* Image on Top, Text Underneath *//*}
            <Link
              href={`/articles/${featuredArticle.slug}`}
              className="group block overflow-hidden rounded-[24px] border-2 border-neutral-900 bg-white transition-shadow hover:shadow-lg"
            >
              {/* Full Article Image *//*}
              <ArticleImage
                article={featuredArticle}
                fit="contain"
                className="aspect-[16/9] w-full"
              />

              {/* Article Information *//*}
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

        {/* Latest Articles *//*}
        {latestArticles.length > 0 && (
          <section className="lg:mx-auto lg:max-w-7xl lg:px-16">
            <h2 className="mb-2 text-2xl font-semibold lg:text-4xl lg:font-light">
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
                  className="group flex gap-4 border-b border-neutral-300 pb-5 lg:items-center lg:gap-8"
                >
                  <ArticleImage
                    article={article}
                    sizes="(min-width: 640px) 208px, 112px"
                    className="h-28 w-28 shrink-0 sm:h-36 sm:w-44 lg:h-32 lg:w-52"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-red lg:hidden">
                      {article.topic}
                    </span>

                    <h3 className="line-clamp-3 text-base font-semibold leading-snug transition-colors duration-150 group-hover:text-red sm:text-lg lg:text-2xl lg:font-bold">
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

                  <span className="hidden shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-red lg:block">
                    {article.topic}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
        </main>
    ); 
}*/
