// export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import { roadmaps } from "@/data/roadmaps";

export const metadata: Metadata = {
    title: "Roadmaps",
    description: "Structured software enineering learning paths.",
};

export default function RoadmapsPage() {
    return (
        <section className="container-main min-h-[65vh] py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Structured Learning
            </p>

            <h1 className="mt-4 text-xl font-bold text-slate-900">
                Engineering Roadmaps
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Follow structured learning paths to develop your software engineering knowledge progressively.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
                {roadmaps.map((roadmap) => (
                    <Link
                        key={roadmap.slug}
                        href={`/roadmaps/${roadmap.slug}`}
                        className="rounded-2xl border bg-white border-slate-200 p-7 shadow-sm transition duration-300 hover:translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5"
                    >
                        <span className="text-xs font-semibold text-blue-600">
                            {roadmap.level}
                        </span>

                        <h2 className="mt-4 text-xl font-bold text-slate-900">
                            {roadmap.title}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            {roadmap.description}
                        </p>

                        <p className="mt-5 text-sm text-slate-800">
                            {roadmap.duration}
                        </p>

                        <span className="mt-6 inline-block text-sm font-semibold text-blue-600">
                            View roadmap →
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
