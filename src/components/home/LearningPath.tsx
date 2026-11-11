import Link from "next/link";
import { roadmaps } from "@/data/roadmaps";

export default function LearningPath() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="container-main">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Structured learning
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                            Choose your learning path.
                        </h2>
                        <p className="mt-3 max-w-xl leading-7 text-slate-600">
                            Follow a structured sequence of topics and progressively build your engineering knowledge.
                        </p>
                    </div>

                    <Link
                        href="/roadmaps"
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                        All roadmaps →
                    </Link>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {roadmaps.map((roadmap) => (
                        <Link
                            key={roadmap.slug}
                            href={`/roadmaps/${roadmap.slug}`}
                            className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600">
                                    {roadmap.title}
                                </h3>

                                <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    {roadmap.duration}
                                </span>
                            </div>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                {roadmap.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {roadmap.topics.map((topic) => (
                                    <span key={topic} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                                        {topic}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-6 text-sm font-semibold text-blue-600">
                                Explore roadmap →
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
