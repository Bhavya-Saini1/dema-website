"use client";
import Link from "next/link";
import { useState } from "react";
import { roles } from "@/lib/roles";
import { membership } from "@/lib/membership";
import { social } from "@/lib/social";

const filters = ["All", "Marketing", "Technology", "Events", "Finance"];

const faqs = [
  {
    question: "Who can join DEMA?",
    answer:
        "Students from any program or year are welcome to become general members.",
  },
  {
    question: "Do I need experience?",
    answer:
        "No! We welcome students with different backgrounds, interests, and levels of experience.",
  },
  {
    question: "What's the difference between membership and associate roles?",
    answer:
        "General membership gives you access to our events and community. Associate roles let you work directly with a DEMA department.",
  },
];

function PhotoPlaceholder({
                            src,
                            alt,
                            className = "",
                          }: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
      <div className={`relative overflow-hidden bg-[#E8DAD8] ${className}`}>
        <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            loading="lazy"
        />
        <div className="absolute bottom-3 left-3 bg-[#1A3A5C]/80 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-white">
          Photo placeholder
        </div>
      </div>
  );
}

export default function JoinSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRoles =
      activeFilter === "All"
          ? roles
          : roles.filter((role) => role.department === activeFilter);

  return (
      <section id="join" className="text-navy">

        {/* HERO */}
        <div className="bg-[#FBEFEF] px-6 py-20 md:px-12 lg:px-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">

            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red">
                Join
              </p>

              <h2 className="mt-5 font-sans text-6xl font-bold leading-[0.9] tracking-tight md:text-7xl">
                Come Build
                <br />
                With Us
              </h2>

              <p className="mt-5 max-w-sm text-base font-light leading-relaxed">
                Meet people, explore new interests, and build something together.
                There's a place for everyone at DEMA.
              </p>

              <div className="mt-9 grid max-w-md grid-cols-3 gap-4">
                {[
                  "Small facts",
                  "10+ events",
                  "Useful opportunities",
                ].map((fact) => (
                    <div key={fact} className="flex items-start gap-2">
                      <span className="mt-1 h-4 w-4 shrink-0 border border-navy" />
                      <span className="text-xs leading-snug">{fact}</span>
                    </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                    href="#general-membership"
                    className="border border-red bg-red px-5 py-3 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-dark"
                >
                  Just want to attend
                </a>

                <a
                    href="#associate"
                    className="border border-red px-5 py-3 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-red transition-colors hover:bg-red hover:text-white"
                >
                  Want to help run the club?
                </a>
              </div>
            </div>

            <div className="grid gap-3 lg:col-span-7">
              <PhotoPlaceholder
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200"
                  alt="Students collaborating around a table"
                  className="h-64 md:h-80"
              />

              <PhotoPlaceholder
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200"
                  alt="University students at an event"
                  className="h-48 md:h-56"
              />
            </div>

          </div>
        </div>

        {/* GENERAL MEMBERSHIP */}
        <div
            id="general-membership"
            className="bg-[#F2F7F7] px-6 py-20 md:px-12 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">

              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red">
                  Open
                </p>

                <h3 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                  General membership
                </h3>

                <p className="mt-4 max-w-xl text-base font-light leading-relaxed">
                  No selection process. Fill out the form and join our community
                  for events, workshops, networking opportunities, and Industry
                  Night.
                </p>

                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-navy/60">
                  Everyone is welcome
                </p>
              </div>

              <div className="lg:col-span-5">
                <PhotoPlaceholder
                    src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1000"
                    alt="Students enjoying a group event"
                    className="h-64 md:h-80"
                />
              </div>

            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-navy/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm font-light">
                Just want to attend events and meet other students? General
                membership is for you.
              </p>

              <a
                  href={membership.generalHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block border border-red bg-red px-7 py-3 text-center font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-dark"
              >
                Application
              </a>
            </div>

          </div>
        </div>

        {/* ASSOCIATE APPLICATIONS */}
        <div
            id="associate"
            className="bg-[#FBEFEF] px-6 py-20 md:px-12 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red">
                  {membership.associateOpen
                      ? "Open · Round 2"
                      : "Currently closed"}
                </p>

                <h3 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                  Associate
                </h3>

                <p className="mt-4 max-w-xl text-base font-light leading-relaxed">
                  Interested in getting more involved? Explore our departments
                  and find a role that interests you.
                </p>
              </div>

              {membership.associateOpen ? (
                  <div className="md:text-right">
                    <a
                        href={membership.associateHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block border border-red bg-red px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-dark"
                    >
                      Apply for Round 2
                    </a>

                    <p className="mt-2 text-xs text-red">
                      Application period
                    </p>
                  </div>
              ) : (
                  <div className="md:text-right">
                <span className="inline-block border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Applications closed
                </span>

                    <p className="mt-2 text-xs text-neutral-500">
                      Follow us for future opportunities
                    </p>
                  </div>
              )}

            </div>

            {/* ROLE FILTERS */}
            <div className="mt-12 flex flex-wrap gap-3 border-t border-navy/20 pt-8">
              {filters.map((filter) => (
                  <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      style={{
                        backgroundColor:
                            activeFilter === filter ? "#1A3A5C" : "transparent",
                        color:
                            activeFilter === filter ? "#FFFFFF" : "#1A3A5C",
                        borderColor:
                            activeFilter === filter
                                ? "#1A3A5C"
                                : "rgba(26, 58, 92, 0.3)",
                      }}
                      className="rounded-full border px-5 py-2 font-mono text-[0.65rem] font-bold uppercase tracking-widest transition-all duration-500 ease-in-out"
                  >
                    {filter}
                  </button>
              ))}
            </div>

            {/* ROLE CARDS */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {filteredRoles.map((role) => (
                  <Link
                      key={role.slug}
                      href={`/roles/${role.slug}`}
                      className="group block border border-navy/20 bg-white p-6 transition-all duration-300 hover:border-red hover:bg-[#F2F7F7]"
                  >
                    <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-navy/20 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest">
                    {role.department}
                  </span>

                      <span className="font-mono text-[0.6rem] uppercase tracking-widest text-navy/60">
                    {role.period}
                  </span>
                    </div>

                    <h4 className="mt-6 text-2xl font-bold group-hover:text-red">
                      {role.name}
                    </h4>

                    <p className="mt-3 text-sm font-light leading-relaxed">
                      {role.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4">
                  <span className="font-mono text-[0.6rem] uppercase tracking-widest text-navy/50">
                    Role information
                  </span>

                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-red">
                    Learn more →
                  </span>
                    </div>
                  </Link>
              ))}
            </div>

            <p className="mt-8 text-xs font-light text-navy/60">
              Role descriptions are placeholders and can be updated with the
              current available positions.
            </p>

          </div>
        </div>

        {/* FAQ */}
        <div className="bg-[#F2F7F7] px-6 py-20 md:px-12 lg:px-16">
          <div className="mx-auto max-w-7xl">

            <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-red">
                  FAQ
                </p>

                <h3 className="mt-4 text-3xl font-bold">
                  Questions?
                </h3>

                <p className="mt-3 text-sm font-light leading-relaxed">
                  A few answers to common questions about joining DEMA.
                </p>
              </div>

              {faqs.map((faq, index) => (
                  <div
                      key={faq.question}
                      className="border-l border-navy/20 pl-6"
                  >
                    <p className="font-mono text-xs text-navy/50">
                      Q{index + 1}
                    </p>

                    <h4 className="mt-4 text-lg font-bold">
                      {faq.question}
                    </h4>

                    <p className="mt-3 text-sm font-light leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
              ))}

            </div>

            <div className="mt-16 border-t border-navy/20 pt-8 text-center">
              <p className="text-lg font-light">
                Find your people. Explore your interests. Come build with us.
              </p>

              <a
                  href={social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block font-mono text-xs font-bold uppercase tracking-widest text-red underline underline-offset-4"
              >
                Follow DEMA for updates
              </a>
            </div>

          </div>
        </div>

      </section>
  );
}
