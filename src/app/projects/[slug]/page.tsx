// export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import LongFormReading from "@/components/concepts/LongFormReading";
import { projects, getProjectBySlug } from "@/data/projects";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug
    }));
}

export async function generateMetadata({ params, }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    return project ? {
        title: project.title,
        description: project.description,
        openGraph: { title: `${project.title} | Engineering Atlas`, description: project.description },
    } : { title: "Project Not Found " };
}

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) notFound();

    return (
        <article className="container-main max-w-5xl py-14 sm:py-20">
            <Breadcrumb
                items={[
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/projects" },
                    { label: project.title }
                ]}
            />

            <header className="border-b border-slate-200 pb-10">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{project.category}</span>
                <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{project.title}</h1>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">{project.level}</span>
                    {project.technologies.map((technology) => (
                        <span key={technology} className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">{technology}</span>
                    ))}
                </div>
                <a href={project.repository} target="_blank" rel="noreferrer" className="mt-7 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                    View source repository ↗
                </a>
            </header>

            <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Project overview</p>
                <p className="mt-3 leading-8 text-slate-700">{project.overview}</p>
            </section>

            <section className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900">Capabilities and scope</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                        <div key={feature} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                            <span className="font-bold text-blue-600">✓</span>
                            <span className="text-sm leading-7 text-slate-700">{feature}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-14">
                <h2 className="text-2xl font-bold text-slate-900">Architecture at a glance</h2>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">The following sequence summarises the principal components and boundaries described in the project material.</p>
                <ol className="mt-6 space-y-3">
                    {project.architecture.map((component, index) => (
                        <li key={component} className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">{index + 1}</span>
                            <span className="pt-1 text-sm leading-7 text-slate-700">{component}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <div className="mt-16 border-t border-slate-200 pt-12">
                <LongFormReading sections={project.sections} />
            </div>

            <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-900">What this project teaches</h2>
                <ul className="mt-5 space-y-3">
                    {project.learningOutcomes.map((outcome) => (
                        <li key={outcome} className="flex gap-3 text-sm leading-7 text-slate-700">
                            <span className="text-blue-600">✓</span><span>{outcome}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {project.references && (
                <section className="mt-10">
                    <h2 className="text-xl font-bold text-slate-900">Project links</h2>
                    <ul className="mt-4 space-y-2">
                        {project.references.map((reference) => (
                            <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-700 hover:underline">{reference.label} ↗</a></li>
                        ))}
                    </ul>
                </section>
            )}
        </article>
    );
}
