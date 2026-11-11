// export const instant = false;

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import BreadCrumb from "@/components/ui/Breadcrumb";
import LongFormReading from "@/components/concepts/LongFormReading";
import { concepts, getConceptBySlug } from "@/data/concepts";

type Props = {
    params: Promise<{ slug: string }>,
};

export function generateStaticParams() {
    return concepts.map((concept) => ({ slug: concept.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const concept = getConceptBySlug(slug);

    if (!concept) return { title: "Concept Not Found" };

    return {
        title: concept.title,
        description: concept.description,
        openGraph: {
            title: `${concept.title} | Engineering Atlas`,
            description: concept.description,
            type: "article",
        },
    };
}

export default async function ConceptDetailPage({ params }: Props) {
    const { slug } = await params;
    const concept = getConceptBySlug(slug);

    if (!concept) notFound();

    return (
        <article className="container-main max-w-5xl py-14 sm:py-20">
            <BreadCrumb
                items={[
                    { label: "Home", href: "/" },
                    { label: "Concepts", href: "/concepts" },
                    { label: concept.title }
                ]}
            />

            <header className="border-b border-slate-200 pb-10">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        {concept.category}
                    </span>
                    <span className="text-sm text-slate-500">{concept.difficulty}</span>
                    <span className="text-sm text-slate-400">.</span>
                    <span className="text-sm text-slate-500">{concept.readTime} read</span>
                </div>

                <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                    {concept.title}
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                    {concept.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {concept.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-slate-200 px-3 py-1.5 text-xs text-slate-600">
                            {tag}
                        </span>
                    ))}
                </div>
            </header>

            {concept.illustration && (
                <figure className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <Image
                        src={concept.illustration.src}
                        alt={concept.illustration.alt}
                        width={1600}
                        height={1200}
                        priority
                        className="h-auto w-full rounded-xl object-contain"
                        sizes="(max-width: 768px) 100vw, 900px"
                    />

                    <figcaption className="px-2 pb-2 pt-3 text-sm leading-6 text-slate-500">
                        {concept.illustration.caption}
                    </figcaption>
                </figure>
            )}

            <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0, 1fr)_240pxpx]">
                <div className="min-w-0">
                    <section className="mb-12 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                            Concept Overview
                        </p>
                        <p className="mt-3 text-base leading-8 text-slate-700">
                            {concept.overview}
                        </p>
                    </section>

                    <LongFormReading sections={concept.sections} />

                    <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                        <h2 className="text-2xl font-bold text-slate-900">Key Takeaways</h2>
                        <ul className="mt-5 space-y-3">
                            {concept.keyTakeaways.map((item) => (
                                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                                    <span className="mt-1 text-blue-600">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {concept.references && concept.references.length > 0 && (
                        <section className="mt-10">
                            <h2 className="text-xl font-bold text-slate-900">References and further reading</h2>
                            <ul className="mt-4 space-y-2">
                                {concept.references.map((reference) => (
                                    <li key={reference.url}>
                                        <a href={reference.url} target={reference.url.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="text-sm font-medium text-blue-700 underline-offset-4 hover:underline">
                                            {reference.label} →
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
                    <h2 className="font-bold text-slate-900">On this page</h2>
                    <nav className="mt-4">
                        <ol className="space-y-3">
                            {concept.sections.map((section, index) => (
                                <li key={section.heading}>
                                    <a href={`#section-${index + 1}`} className="text-sm leading-6 text-slate-600 hover:text-blue-700">
                                        {section.heading}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                    <div className="mt-6 border-t border-slate-100 pt-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Reading time</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">{concept.readTime}</p>
                    </div>
                </aside>
            </div>
        </article>
    );
}
