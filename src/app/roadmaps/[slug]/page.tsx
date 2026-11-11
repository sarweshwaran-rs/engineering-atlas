// export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import LongFormReading from "@/components/concepts/LongFormReading";
import { roadmaps, getRoadmapBySlug } from "@/data/roadmaps";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return roadmaps.map((roadmap) => ({
        slug: roadmap.slug
    }));
}

export async function generateMetadata({ params, }: Props): Promise<Metadata> {
    const { slug } = await params;
    const roadmap = getRoadmapBySlug(slug);

    return roadmap ? {
        title: roadmap.title,
        description: roadmap.description,
        openGraph: {title: `${roadmap.title} | Engineering Atlas`, description: roadmap.description},
    } : { title: "Roadmao Not Found" };
}

export default async function RoadmapDetailPage({ params }: Props) {
    const { slug } = await params;
    const roadmap = getRoadmapBySlug(slug);

    if (!roadmap) notFound();

    return (
        <article className="container-main max-w-5xl py-14 sm:py-16">
            <Breadcrumb
                items={[
                    { label: "Home", href: "/" },
                    { label: "Roadmaps", href: "/roadmaps" },
                    { label: roadmap.title }
                ]}
            />

            <header className="border-b border-slate-200 pb-10">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold  text-blue-700">
                    {roadmap.level}
                </span>

                <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                    {roadmap.title}
                </h1>

                <p className="mt-5 max-w-3xl leading-8 text-slate-600">
                    {roadmap.description}
                </p>

                <p className="mt-5 text-sm font-medium text-slate-500">
                    Suggested duration: {roadmap.duration}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                    {roadmap.topics.map((topic) => <span key={topic} className="rounded-md bg-slate-100 px-3 py-1.5 text-xs text-slate-600">{topic}</span>)}
                </div>
            </header>

            <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Roadmap Overview</p>
                <p className="mt-3 leading-8 text-slate-700">{roadmap.overview}</p>
            </section>

            <section className="mt-14">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Learning progression</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">Work through each stage</h2>
                    <p className="mt-3 max-w-3xl leading-7 text-slate-600">Complete the learning outcomes and practice tasks before moving forward.  The sequence is intended to build on earlier knowledge.</p>
                </div>

                <ol className="mt-8 space-y-6">
                    {roadmap.stages.map((stage, index) => (
                        <li key={stage.title} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                                    Stage {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="text-xs text-slate-400">{stage.topics.length} topics</span>
                            </div>
                            <h3 className="mt-3 text-xl font-bold text-slate-900">{stage.title}</h3>
                            <p className="mt-3 leading-7 text-slate-600">{stage.description}</p>

                            <div className="mt-6">
                                <h4 className="text-sm font-semibold text-slate-900">Topics to study</h4>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {stage.topics.map((topic) => <span key={topic} className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">{topic}</span>)}
                                </div>
                            </div>

                            <div className="mt-6">
                                <h4 className="text-sm font-semibold text-slate-900">Learning outcomes</h4>
                                <ul className="mt-3 space-y-2">
                                    {stage.outcomes.map((outcome) => <li key={outcome} className="flex gap-3 text-sm leading-7 text-slate-700"><span className="text-blue-600">✓</span><span>{outcome}</span></li>)}
                                </ul>
                            </div>

                            {stage.suggestedPractice && (
                                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                                    <h4 className="text-sm font-semibold text-emerald-900">Suggessted practice</h4>
                                    <p className="mt-2 text-sm leading-7 text-emerald-900/90">{stage.suggestedPractice}</p>
                                </div>
                            )}
                        </li>
                    ))}
                </ol>
            </section>

            <div className="mt-16 border-t border-slate-200 pt-12">
                <LongFormReading sections={roadmap.sections} />
            </div>

            <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-900">Expected outcomes</h2>
                <ul className="mt-5 space-y-3">
                    {roadmap.keyOutcomes.map((outcome) => <li key={outcome} className="flex gap-3 text-sm leading-7 text-slate-700"><span className="text-blue-600">✓</span><span>{outcome}</span></li>)}
                </ul>
            </section>
        </article>
    );
}
