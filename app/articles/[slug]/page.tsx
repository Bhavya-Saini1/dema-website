import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SearchBar from "@/components/demalogue/SearchBar"; 
import {
  articles, 
  getArticle, 
  getReadingTime, 
  type ArticleBlock, 
} from "@/lib/articles";

type ArticlePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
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
      ...(article.coverImage ? { images: [article.coverImage.src] } : {}),
    },
  };
}

function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mt-10 space-y-7 border-t border-navy/20 pt-10">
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
              {block.items.map((item) => (
                <li key={item}>{item}</li>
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

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle(params.slug);
  if (!article) {
    notFound();
  }

  const byline = article.authors.join(", ");
  const readingTime = getReadingTime(article);

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="hidden lg:block">
        <SearchBar />
      </div>

      <article className="px-5 pb-16 pt-6 sm:px-8 md:px-12 md:py-14 lg:px-0 lg:pb-24 lg:pt-0">
        {/* On mobile, it is text, then image. On desktop, the image sits behind the text. */}
        <header className="mx-auto max-w-5xl lg:relative lg:isolate lg:max-w-none lg:bg-navy lg:text-neutral-50">
          <div className="lg:mx-auto lg:flex lg:min-h-[30rem] lg:max-w-7xl lg:flex-col lg:justify-between lg:px-16 lg:py-8">
            {/* Reading time and date */}
            <div className="flex items-center justify-between gap-4 border-b border-navy/20 pb-5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 sm:text-sm lg:border-0 lg:pb-0 lg:text-neutral-50">
              <span>{readingTime} min read</span>
              <time dateTime={article.date}>{article.dateLabel}</time>
            </div>

            {/* Article Title */}
            <h1 className="mt-8 font-sans text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl md:mt-12 md:text-5xl lg:my-10 lg:max-w-5xl lg:text-6xl lg:text-neutral-50">
              {article.title}
            </h1>

            {/* Author and Topic */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 font-mono text-xs font-bold uppercase tracking-[0.12em] lg:mt-0 lg:text-sm">
              <p className="text-neutral-500 lg:text-neutral-50">By {byline}</p>
              <p className="text-red lg:text-neutral-50">{article.topic}</p>
            </div>
          </div>

          {/* Article Image */}
          {article.coverImage ? (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-navy/20 bg-neutral-100 sm:mt-10 lg:absolute lg:inset-0 lg:-z-10 lg:mt-0 lg:aspect-auto lg:border-0">
              <Image
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 100vw, 60rem"
              />
              {/* Navy tint so the white text stays readable on any photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-r from-navy via-navy/90 to-navy/75 lg:block"
              />
            </div>
          ) : null}
        </header>

        <div className="mx-auto max-w-5xl lg:max-w-3xl">
          {/* Article Blurb */}
          <div className="mt-7 lg:mt-14">
            <p className="text-lg font-light leading-relaxed text-neutral-600 sm:text-xl sm:leading-9 lg:text-center lg:text-2xl">
              {article.dek}
            </p>

            {/* Subscribe Link */}
            <div className="mt-5 flex justify-end lg:mt-8">
              <a
                href="https://dema-logue.beehiiv.com/subscribe"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold uppercase tracking-wider text-navy underline underline-offset-4 transition-colors hover:text-red"
              >
                Subscribe to the DEMALOGUE
              </a>
            </div>
          </div>

          {/* Article Text */}
          <ArticleBody blocks={article.body} />

          {/* Article Source */}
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

  /*
  return (
    <main>
      <article className="px-6 py-14 md:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/#articles"
            className="font-mono text-xs font-bold uppercase tracking-widest text-navy transition-colors duration-150 hover:text-red"
          >
            Articles
          </Link>

          <p className="mt-8 font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-red">
            {article.dateLabel} · {article.topic}
          </p>

          <h1 className="mt-4 font-sans text-4xl font-bold leading-[1.1] tracking-tight text-navy md:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
            By {byline}
          </p>

          <p className="mt-6 text-lg font-light leading-relaxed text-neutral-600">
            {article.dek}
          </p>

          {article.coverImage ? (
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-navy/20 bg-neutral-100">
              <Image
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 48rem"
              />
            </div>
          ) : null}

          <ArticleBody blocks={article.body} />

          <p className="mt-14 font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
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
*/
