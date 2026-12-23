"use client";
 
import Image from "next/image";
import { useState } from "react";
import { PiArrowLeftBold, PiArrowRightBold } from "react-icons/pi";
import { recentEvents } from "@/lib/recent-events";
 
// Side cards sit behind the center card (lower z-index) and overlap it.
const positions = {
  center: "left-[10%] z-20 h-full w-[80%] md:left-[25%] md:w-1/2",
  left: "left-0 z-10 h-[76%] w-[60%] cursor-pointer md:w-[38%]",
  right: "left-[40%] z-10 h-[76%] w-[60%] cursor-pointer md:left-[62%] md:w-[38%]",
  hidden: "pointer-events-none left-[31%] z-0 h-[65%] w-[38%] opacity-0",
};
 
const arrowClass =
  "absolute top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-navy bg-neutral-50/90 text-navy transition-colors hover:bg-navy hover:text-neutral-50";
 
const pad = (n: number) => String(n).padStart(2, "0");
 
export default function EventsPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = recentEvents.length;
 
  const showPrevious = () => setActiveIndex((i) => (i - 1 + total) % total);
  const showNext = () => setActiveIndex((i) => (i + 1) % total);
 
  return (
    <section id="events" className="px-6 ">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center font-sans text-4xl font-bold leading-none tracking-tight text-red md:text-6xl">
          Recent Events
        </h2>

        <div className="relative mt-6 h-[28rem] md:h-[38rem]">
          {recentEvents.map((event, index) => {
            const offset = (index - activeIndex + total) % total;
            const position =
              offset === 0 ? "center" : offset === 1 ? "right" : offset === total - 1 ? "left" : "hidden";
            const isActive = position === "center";
 
            return (
              <article
                key={event.name}
                onClick={isActive ? undefined : () => setActiveIndex(index)}
                aria-hidden={!isActive}
                className={`absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-navy shadow-xl transition-all duration-700 ease-in-out motion-reduce:transition-none ${positions[position]}`}
              >
                <Image
                  src={event.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 512px, 80vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" />
 
                {isActive ? (
                  <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-10">
                    <time dateTime={event.date} className="font-sans text-sm text-neutral-50/80">
                      {event.dateLabel}
                    </time>
                    <h3 className="mt-2 font-sans text-3xl font-bold leading-tight tracking-tight text-neutral-50 md:text-4xl">
                      {event.name}
                    </h3>
                    <p className="mt-3 text-base font-light leading-relaxed text-neutral-50">
                      {event.blurb}
                    </p>
                  </div>
                ) : (
                  <div
                    className={`relative z-10 flex h-full flex-col justify-end p-5 ${
                      position === "right" ? "items-end text-right" : "items-start"
                    }`}
                  >
                    {/* Only the outer part of a side card is visible, so keep the title narrow */}
                    <p className="hidden w-3/5 font-sans text-2xl font-bold leading-tight text-neutral-50 md:block">
                      {event.name}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
 
          <button type="button" onClick={showPrevious} aria-label="Previous event" className={`${arrowClass} -left-4`}>
            <PiArrowLeftBold aria-hidden="true" />
          </button>
          <button type="button" onClick={showNext} aria-label="Next event" className={`${arrowClass} -right-4`}>
            <PiArrowRightBold aria-hidden="true" />
          </button>
        </div>
 
        <div className="mt-4 flex justify-center gap-1">
          {recentEvents.map((event, index) => (
            <button
              key={event.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${event.name}`}
              aria-current={index === activeIndex}
              className="group py-3"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-8 bg-red" : "w-4 bg-red/25 group-hover:bg-red/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
 