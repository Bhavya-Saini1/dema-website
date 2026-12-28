import ArticlesPreview from "@/components/home/ArticlesPreview";
import EventsPreview from "@/components/home/EventsPreview";
import JoinSection from "@/components/home/JoinSection";
import NextEvent from "@/components/home/NextEvent";
import { social } from "@/lib/social";
import Hero from "@/components/home/hero";
 
const MARQUEE_PHRASE = "BUSINESS • TECHNOLOGY • DESIGN • INNOVATION •";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.5V23h-4V8.5z" />
    </svg>
  );
}

function WordmarkDivider() {
  return (
    <div className="flex w-full flex-col gap-[2px]" aria-hidden="true">
      <span className="block h-px w-full bg-navy" />
      <span className="block h-px w-full bg-navy" />
      <span className="block h-px w-full bg-navy" />
    </div>
  );
}

function MarqueeCopy() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          className="px-8 font-mono text-sm font-bold tracking-[0.28em] text-navy"
        >
          {MARQUEE_PHRASE}
        </span>
      ))}
    </div>
  );
}

const REASONS = [
  {
    title: "Meet the industry",
    text: "Talk to professionals at events like our Deloitte networking and mentorship session.",
    icon: "M4 8h16v11H4z M9 8V5h6v3 M4 13h16",
  },
  {
    title: "Prove your skills",
    text: "Take on other students in case competitions like DEMA x CML.",
    icon: "M7 4h10v6a5 5 0 0 1-10 0z M7 6H4v1a3 3 0 0 0 3 3 M17 6h3v1a3 3 0 0 1-3 3 M12 15v5 M8 20h8",
  },
  {
    title: "Learn by doing",
    text: "Join workshops like From Problems to Products, run with the Young Entrepreneur Conference.",
    icon: "M9 15.2a6 6 0 1 1 6 0V18H9z M10 21h4",
  },
  {
    title: "Find your people",
    text: "Make friends across programs at events throughout the year.",
    icon: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 19a6 6 0 0 1 12 0 M16 5.5a3 3 0 0 1 0 5 M17.5 14a6 6 0 0 1 3.5 5",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />
      
      <NextEvent />


      <section id="about" className="px-6 py-12 md:px-12 lg:px-16">
  <div className="mx-auto max-w-7xl">
    <h2 className="font-sans text-4xl font-bold tracking-tight text-red md:text-5xl">
      Why join DEMA?
    </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
        <li className="rounded-full bg-red px-4 py-2 text-sm font-bold text-neutral-50">
          Club of the Year 2024
        </li>
        <li className="rounded-full bg-red px-4 py-2 text-sm font-bold text-neutral-50">
          Club Excellence Award 2025 &amp; 2026
        </li>
      </ul>
      <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-navy md:text-lg">
        DEMA connects UTM students with industry across business, technology, design,
        and innovation.
      </p>
    <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {REASONS.map((reason) => (
        <li key={reason.title} className="rounded-2xl border border-navy p-6">

          < svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mb-4 h-8 w-8 text-red"
          >
            < path d={reason.icon} />
          </svg>

          <h3 className="text-xl font-bold text-navy">{reason.title}</h3>
          <p className="mt-3 font-light leading-relaxed text-navy">
            {reason.text}
          </p>
        </li>
      ))}
    </ul>
    <div className="mt-8 flex flex-wrap gap-4">
      <a
        href="#join"
        className="inline-block rounded-2xl border border-red bg-red px-6 py-3 text-xs font-bold uppercase tracking-widest text-neutral-50 transition-colors duration-150 hover:border-red-dark hover:bg-red-dark"
      >
        Join the club
      </a>
      <a
        href="/team"
        className="inline-block rounded-2xl border border-navy px-6 py-3 text-xs font-bold uppercase tracking-widest text-navy transition-colors duration-150 hover:bg-navy hover:text-neutral-50"
      >
        Meet the team
      </a>
    </div>
  </div>
  </section>

      <EventsPreview />

      <ArticlesPreview />

      <JoinSection />
    </main>
  );
}
