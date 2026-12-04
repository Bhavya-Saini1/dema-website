
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { learnToNetwork, demSoiree } from "@/lib/next-event";

const pastEvents = [
  {
    ...learnToNetwork,
    date: "2026-10-14",
  },
  {
    ...demSoiree,
    date: "2026-09-30",
  },
].sort((a, b) => b.date.localeCompare(a.date));

export default function EventsPage() {
  const featuredEvent = learnToNetwork;

  return (
    <main>
      <section className="bg-navy px-6 py-12 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <h1
            className="font-sans text-4xl font-bold md:text-6xl"
            style={{ color: "#FFFFFF" }}
          >
            Events
          </h1>
        </div>
      </section>

      {/* Featured event */}
      <section className="px-6 py-12 md:px-12 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 font-sans text-2xl font-bold text-navy md:text-3xl">
            Featured Event
          </h2>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-16">

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-navy">
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="flex flex-col items-start">
              <h3 className="font-sans text-3xl font-bold text-navy md:text-4xl">
                {featuredEvent.name}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                {featuredEvent.blurb}
              </p>

              <div className="mt-6 flex flex-col gap-3 text-navy">
                <div className="flex items-center gap-3">
                  <CalendarDays size={20} />
                  <span>{featuredEvent.dateLabel}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 size={20} />
                  <span>{featuredEvent.timeLabel}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={20} />
                  <span>{featuredEvent.place}</span>
                </div>
              </div>

              <Link
                href={featuredEvent.href}
                className="mt-8 inline-block rounded-full bg-navy px-7 py-3 font-mono text-sm font-bold transition-colors hover:bg-red"
                style={{ color: "#FFFFFF" }}
              >
                View Event →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Event timeline */}
      <section className="px-6 py-16 md:px-12 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-sans text-3xl font-bold text-navy md:text-4xl">
            Past Events
          </h2>

          <p className="mt-3 text-neutral-600">
            Explore the events and experiences we've shared.
          </p>

          <div className="relative mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-2 hidden h-0.5 bg-navy/30 md:block"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-0 left-2 top-2 w-0.5 bg-navy/30 md:hidden"
            />

            {pastEvents.map((event) => (
              <article
                key={event.slug}
                className="relative pl-10 md:pl-0"
              >
                <div className="absolute left-0 top-0 z-10 h-4 w-4 rounded-full border-4 border-navy bg-white md:left-0" />

                <p className="mb-5 font-mono text-xs font-bold uppercase tracking-widest text-navy md:mt-8">
                  {event.dateLabel}
                </p>

                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-navy">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover"
                  />
                </div>

                <h3 className="mt-5 font-sans text-xl font-bold text-navy">
                  {event.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {event.blurb}
                </p>

                <Link
                  href={event.href}
                  className="mt-5 inline-block rounded-full bg-navy px-5 py-2 font-mono text-xs font-bold transition-colors hover:bg-red"
                  style={{ color: "#FFFFFF" }}
                >
                  Learn More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
