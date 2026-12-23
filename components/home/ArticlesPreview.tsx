import Image from "next/image";
import Link from "next/link";
import { getFeaturedArticle, getIndexArticles } from "@/lib/articles";

export default function ArticlesPreview() {
  const featured = getFeaturedArticle();
  const index = getIndexArticles();

  return (
    <section id="articles" className="px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-sans text-4xl md:text-5xl font-bold  text-red">
            Check Out Our Articles!! 
            {/* this will become a link to the articles page when we have a dedicated page for it*/}
          </h2>
          <a
            href="https://dema-logue.beehiiv.com/subscribe"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs font-bold tracking-widest text-navy transition-colors duration-150 hover:text-red"
          >
            & Subscribe on DEMALOGUE
          </a>
        </div>

        <article className="mt-10 lg:mt-5 grid grid-cols-1 gap-8  lg:grid-cols-12 lg:gap-10 lg:pt-12">
          {featured.coverImage ? (
            <Link
              href={`/articles/${featured.slug}`}
              className="relative block rounded-2xl aspect-[16/10] w-full overflow-hidden border border-navy/20 bg-neutral-100 lg:col-span-7"
            >
              <Image
                src={featured.coverImage.src}
                alt={featured.coverImage.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority
              />
            </Link>
          ) : null}
          <div className="lg:col-span-5 lg:self-center lg:-translate-y-5">
            <h3 className="mt-4">
              <Link
                href={`/articles/${featured.slug}`}
                className="font-sans text-2xl font-bold leading-[1.1] tracking-tight text-navy transition-colors duration-150 hover:text-red md:text-4xl"
              >
                {featured.title}
              </Link>
            </h3>
            <p className="font-sans pt-4 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-navy">
              {featured.dateLabel} · {featured.topic} · By {featured.authors.join(", ")}
            </p>
   
            <p className="mt-5 text-base font-light leading-relaxed mb-4 text-navy">
              {featured.dek}
            </p>
            <Link
              href={`/articles/${featured.slug}`}
              className="inline-block rounded-xl border border-red bg-red px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-neutral-50 transition-colors duration-150 hover:border-red-dark hover:bg-red-dark"
            >
              Read More
            </Link>


          </div>

          
        </article>
      </div>
    </section>
  );
}
