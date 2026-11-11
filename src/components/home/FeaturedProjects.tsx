import Link from "next/link";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Practical engineering
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                            Learn by building
                        </h2>
                        <p className="mt-3 max-w-xl leading-7 text-slate-400">
                            Explore projects that connect engineerng principles with real implementations.
                        </p>
                    </div>

                    <Link
                        href="/projects"
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                        View all projects →
                    </Link>
                </div>

                <div className="mt-10 grid gap-6 bg-white md:grid-cols-2">
                    {projects.map((project) => (
                        <Link 
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="group rounded-2xl border border-slate-200 p-7 transition hover:border-blue-300 hover:shadow-lg"
                        >
                            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                                {project.category}
                            </span>
                            <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-blue-600">
                                {project.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                {project.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                    <span 
                                        key={technology}
                                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-500"
                                        >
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
            </div>
        </section>
    );
}
