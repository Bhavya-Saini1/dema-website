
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
  const featuredEvent = demSoiree;

  return (
    <main className="bg-[#F5F7F9]">
      <section className="bg-navy px-6 py-12 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <h1
            className="text-4xl font-bold tracking-tight md:text-6xl"
            style={{ color: "#FFFFFF" }}
          >
            Events
          </h1>
        </div>
      </section>

      {/* Featured event */}
      <section className="px-6 py-16 md:px-12 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 border-b border-navy/20 pb-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red">
              DEMA Highlights
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Featured Event
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 bg-red"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-navy">
                <Image
                  src={featuredEvent.image}
                  alt={featuredEvent.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex flex-col items-start lg:col-span-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-red">
                Event Recap · 2026
              </p>

              <h3 className="text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl">
                {featuredEvent.name} 2026
              </h3>

              <p className="mt-6 text-lg leading-relaxed text-navy/80">
                {featuredEvent.blurb}
              </p>

              <div className="mt-8 w-full space-y-5 border-t border-navy/20 pt-6">
                <div className="flex items-start gap-4 text-navy">
                  <CalendarDays
                    size={20}
                    className="mt-1 shrink-0 text-red"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-red">
                      Date
                    </p>
                    <p className="mt-1">
                      {featuredEvent.dateLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-navy">
                  <Clock3
                    size={20}
                    className="mt-1 shrink-0 text-red"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-red">
                      Time
                    </p>
                    <p className="mt-1">
                      {featuredEvent.timeLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-navy">
                  <MapPin
                    size={20}
                    className="mt-1 shrink-0 text-red"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-red">
                      Location
                    </p>
                    <p className="mt-1">
                      {featuredEvent.place}
                      <br />
                      {featuredEvent.roomHint}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href={featuredEvent.href}
                className="mt-10 inline-block rounded-none border border-red bg-red px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors hover:border-red-dark hover:bg-red-dark"
                style={{ color: "#FFFFFF" }}
              >
                Explore Event →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Event timeline */}
      <section className="px-6 py-16 md:px-12 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Past Events
            </h2>
            <p className="mt-3 text-neutral-600">
              Take a look at our past events.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            {pastEvents.map((event, index) => {
              const [year, monthNumber, day] =
                event.date.split("-");

              const month = [
                "JAN",
                "FEB",
                "MAR",
                "APR",
                "MAY",
                "JUN",
                "JUL",
                "AUG",
                "SEP",
                "OCT",
                "NOV",
                "DEC",
              ][Number(monthNumber) - 1];

              return (
                <article
                  key={event.slug}
                  className="relative grid grid-cols-[64px_minmax(0,1fr)] gap-5 md:block"
                >
                  <div className="relative md:flex md:h-24 md:justify-center">
                    <div className="relative z-10 flex w-fit flex-col items-start text-navy">
                      <span className="text-xl font-bold leading-none">
                        {year}
                      </span>

                      <span className="mt-1 text-xs font-bold uppercase">
                        {month}
                      </span>

                      <span className="mt-1 text-xl font-bold leading-none">
                        {day}
                      </span>
                    </div>

                    {index < pastEvents.length - 1 && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute bottom-[-40px] left-6 top-20 w-0.5 bg-navy md:hidden"
                        />

                        <div
                          aria-hidden="true"
                          className="absolute left-[calc(50%+2.5rem)] right-[calc(-50%+0.5rem)] top-[30px] hidden h-0.5 bg-navy md:block"
                        />
                      </>
                    )}
                  </div>

                  <div className="min-w-0">
                    <Link
                      href={event.href}
                      className="block"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-none border-2 border-navy">
                        <Image
                          src={event.image}
                          alt={event.imageAlt}
                          fill
                          sizes="(min-width: 768px) 45vw, 80vw"
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-navy">
                      {event.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {event.blurb}
                    </p>

                    <Link
                      href={event.href}
                      className="mt-5 inline-block border-b-2 border-navy pb-1 text-sm font-bold text-navy transition-colors hover:border-red hover:text-red"
                    >
                      Learn More →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              href="/events"
              className="text-sm font-bold text-navy"
            >
              Show for more →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
