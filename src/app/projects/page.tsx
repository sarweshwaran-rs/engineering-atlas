import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
    title: "Projects",
    description: "Practical software engineering projects and implementations."
};

export default function ProjectsPage() {
    return (
        <section className="container-main min-h-[64vh] py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Practical Engineering
            </p>

            <h1 className="mt-4 text-4xl font-semibold text-slate-900">
                Engineering Projects
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Learn how engineering principles and architectural concepts translate into practical software systems.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate/5"
                    >
                        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            {project.category}
                        </span>

                        <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-blue-600">
                            {project.title}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                                <span key={technology} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                                    {technology}
                                </span>
                            ))}
                        </div>

                        <p className="mt-6 text-sm font-semibold text-blue-600">
                            Explore project →
                        </p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
