import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { articles, getArticle, type ArticleBlock } from "@/lib/articles";

type ArticlePageProps = {
  params: { slug: string };
};

// Estimated reading time (Calculated)
function getReadingTime(blocks: ArticleBlock[]) {
  const words = blocks
    .map((block) => {
      if ("text" in block) return block.text;
      if ("items" in block) return block.items.join(" ");
      return "";
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

// This Creates a page for each article 
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

// SEO metadata
export function generateMetadata({
  params,
}: ArticlePageProps): Metadata {
  const article = getArticle(params.slug);

  if (!article) {
    return { title: "Article" };
  }

  return {
    title: article.title,
    description: article.dek,
    openGraph: {
      title: article.title,
      description: article.dek,
      type: "article",
      publishedTime: article.date,
      ...(article.coverImage
        ? {
            images: [
              {
                url: article.coverImage.src,
                alt: article.coverImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.dek,
      ...(article.coverImage
        ? { images: [article.coverImage.src] }
        : {}),
    },
  };
}

// Article content
function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mt-10 space-y-7 border-t border-navy/20 pt-8">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "h2") {
          return (
            <h2
              key={key}
              className="scroll-mt-24 pt-6 font-sans text-2xl font-bold leading-snug tracking-tight text-navy first:pt-0 md:text-[1.75rem]"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={key}
              className="pt-2 font-sans text-lg font-bold leading-snug tracking-tight text-navy md:text-xl"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={key}
              className="border-l-2 border-red pl-5 text-[1.05rem] font-light leading-8 text-navy"
            >
              {block.text}
            </blockquote>
          );
        }

        if (block.type === "list") {
          return (
            <ul
              key={key}
              className="list-disc space-y-3 pl-5 text-[1.05rem] font-light leading-8 text-navy"
            >
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={key} className="my-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-navy/20 bg-neutral-100">
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 42rem"
                />
              </div>

              {block.caption ? (
                <figcaption className="mt-3 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        return (
          <p
            key={key}
            className="text-[1.05rem] font-light leading-8 text-navy"
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

// Individual article page
export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle(params.slug);

  if (!article) {
    notFound();
  }

  const byline = article.authors.join(", ");
  const readingTime = getReadingTime(article.body);

  return (
    <main className="min-h-screen bg-neutral-50">
      <article className="px-5 pb-16 pt-6 sm:px-8 md:px-12 md:py-14 lg:py-20">
        <div className="mx-auto max-w-5xl">

          {/* READING TIME AND DATE */}
          <div className="flex items-center justify-between gap-4 border-b border-navy/20 pb-5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 sm:text-sm">
            <span>{readingTime} min read</span>
            <span>{article.dateLabel}</span>
          </div>

          {/* ARTICLE TITLE */}
          <h1 className="mt-8 font-sans text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl md:mt-12 md:text-5xl">
            {article.title}
          </h1>

          {/* AUTHOR AND TOPIC */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 font-mono text-xs font-bold uppercase tracking-[0.12em]">
            <p className="text-neutral-500">
              By {byline}
            </p>

            <p className="text-red">
              {article.topic}
            </p>
          </div>

          {/* ARTICLE IMAGE */}
          {article.coverImage ? (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-navy/20 bg-neutral-100 sm:mt-10">
              <Image
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60rem"
              />
            </div>
          ) : null}

          {/* ARTICLE BLURB */}
          <div className="mt-7">
            <p className="text-lg font-light leading-relaxed text-neutral-600 sm:text-xl sm:leading-9">
              {article.dek}
            </p>

            {/* SUBSCRIBE LINK */}
            <div className="mt-5 flex justify-end">
              <a
                href="https://dema-logue.beehiiv.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold uppercase tracking-wider text-navy underline underline-offset-4 transition-colors hover:text-red"
              >
                Subscribe to the DEMALOGUE
              </a>
            </div>
          </div>

          {/* ACTUAL ARTICLE TEXT */}
          <ArticleBody blocks={article.body} />

          {/* ARTICLE SOURCE */}
          <p className="mt-14 border-t border-navy/20 pt-6 font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
            Source:{" "}
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy transition-colors duration-150 hover:text-red"
            >
              DEMALOGUE
            </a>
          </p>

        </div>
      </article>
    </main>
  );
}