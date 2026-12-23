import Image from "next/image";
import Link from "next/link";
import EventCountdown from "@/components/home/EventCountdown";
import { nextEvent } from "@/lib/next-event";

export default function NextEvent() {
  return (
    <div className="mx-auto md:mt-12 mt-5 max-w-7xl pb-4  px-4 sm:px-6  lg:gap-x-8 lg:px-8">
    <aside className="lg:col-span-5 lg:col-start-8 lg:-ml-4">
      <p className="font-sans text-4xl md:text-5xl font-bold  text-red">
        Join Us At Our Next Event!!
      </p>

      <div className="relative mt-3 overflow-hidden rounded-2xl">
        <Image
          src={nextEvent.image}
          alt={nextEvent.imageAlt}
          width={1600}
          height={1000}
          className="aspect-[16/10] h-auto w-full object-cover object-center"
          priority
        />
        <div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-5 pb-5 pt-24 sm:px-8 sm:pb-8"
          style={{ color: nextEvent.text_color }}
        >
          <h2 className="break-words font-sans text-4xl font-bold uppercase leading-none sm:text-7xl">
            {nextEvent.name}
          </h2>
          <p className="mt-3 font-mono text-sm font-bold">{nextEvent.place}</p>
          <p className="mt-1 font-mono text-xs font-bold">
            {nextEvent.dateLabel} · {nextEvent.timeLabel}
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-4">
        <a
            href={nextEvent.rsvpHref}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-xl border border-red bg-red px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-neutral-50 transition-colors duration-150 hover:border-red-dark hover:bg-red-dark"
          >
            RSVP
          </a>
          <Link
            href={nextEvent.href}
            className="inline-block rounded-xl border border-navy px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-navy transition-colors duration-150 hover:border-red hover:text-red"
          >
            Details
          </Link>
      </div>
    </aside>
    </div>
  );
}
