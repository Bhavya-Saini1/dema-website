/**
 * Individual Role Details Page
 *
 * Dynamically generates a page for each DEMA executive position
 * using the role's unique URL slug.
 *
 * Retrieves the corresponding role information from the roles
 * data file and displays its details to prospective applicants.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { roles } from "@/lib/roles";

export default function RolePage({
                                     params,
                                 }: {
    params: { slug: string };
}) {
    const role = roles.find((item) => item.slug === params.slug);

    if (!role) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#FBEFEF] px-6 py-20 text-navy md:px-12 lg:px-16">
            <div className="mx-auto max-w-5xl">

                <Link
                    href="/#associate"
                    className="font-mono text-xs font-bold uppercase tracking-widest text-red hover:underline"
                >
                    ← Back to Join
                </Link>

                <div className="mt-16 border-b border-navy/20 pb-12">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-red">
                        {role.department} · {role.period}
                    </p>

                    <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">
                        {role.name}
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed">
                        {role.details}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-2">
                    <section>
                        <h2 className="text-2xl font-bold">
                            What you'll do
                        </h2>

                        <ul className="mt-6 space-y-4">
                            {role.responsibilities.map((item) => (
                                <li
                                    key={item}
                                    className="border-b border-navy/10 pb-4 text-base font-light"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold">
                            What we're looking for
                        </h2>

                        <ul className="mt-6 space-y-4">
                            {role.skills.map((skill) => (
                                <li
                                    key={skill}
                                    className="border-b border-navy/10 pb-4 text-base font-light"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="border-t border-navy/20 pt-10">
                    <h2 className="text-3xl font-bold">
                        Interested?
                    </h2>

                    <p className="mt-3 text-base font-light">
                        Take the next step and apply to join the DEMA team.
                    </p>

                    <a
                        href="/#associate"
                        className="mt-6 inline-block border border-red bg-red px-7 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-dark"
                    >
                        Back to applications
                    </a>
                </div>

            </div>
        </main>
    );
}
