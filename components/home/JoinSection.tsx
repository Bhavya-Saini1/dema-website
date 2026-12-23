import { membership } from "@/lib/membership";
import { social } from "@/lib/social";

export default function JoinSection() {
  return (
    <section id="join" className="px-6 pb-24 lg:pt-6 md:px-12 lg:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-x-8">
        <h2 className="font-sans text-4xl font-bold leading-none tracking-tight text-red lg:col-span-12 lg:text-5xl">
          Get Involved!!
        </h2>
        <p className="max-w-2xl text-lg font-light leading-relaxed text-navy lg:col-span-8">
          Become a part of the DEM Association! Students accepted from all programs!
        </p>

        <div className="flex flex-col items-start gap-6 pt-8 lg:col-span-6 lg:self-stretch">
          <div>
            <h3 className="mt-3 font-sans text-2xl font-bold leading-snug text-navy md:text-3xl">
              General membership
            </h3>
            <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-navy">
              No selection process. Fill the form and you are on the list for
              events, workshops, and Industry Night
            </p>
          </div>
          <a
            href={membership.generalHref}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-block rounded-2xl border border-red bg-red px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-neutral-50 transition-colors duration-150 hover:border-red-dark hover:bg-red-dark"
          >
            Apply Here
          </a>
        </div>

        <div className="flex flex-col items-start gap-6 pt-8 lg:col-span-6 lg:self-stretch">
          <div>
            <h3 className="mt-3 font-sans text-2xl font-bold leading-snug text-navy md:text-3xl">
              Associate
            </h3>
            <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-navy">
              Hiring for the 2026-2027 team. This form is closed. Watch{" "}
              <a
                href={social.instagram}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-navy underline decoration-navy/30 underline-offset-2 transition-colors duration-150 hover:text-red hover:decoration-red"
              >
                Instagram
              </a>{" "}
              and{" "}
              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-navy underline decoration-navy/30 underline-offset-2 transition-colors duration-150 hover:text-red hover:decoration-red"
              >
                LinkedIn
              </a>{" "}
              for the next round.
            </p>
          </div>
          <span
            aria-disabled="true"
            className="mt-auto inline-block rounded-2xl border border-navy/30 px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-neutral-500"
          >
            Applications closed
          </span>
        </div>
      </div>
    </section>
  );
}