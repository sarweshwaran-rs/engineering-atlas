import Image from "next/image";
import type { ReadingSection } from "@/data/content-types";

function Paragraphs({ content }: { content: string }) {
    return (
        <div className="space-y-4">
            {content
                .split("/\n/s*\n/")
                .filter(Boolean)
                .map((paragraph, index) => (
                    <p key={index} className="text-base leading-8 text-slate 600">
                        {paragraph}
                    </p>
                ))
            }
        </div>
    );
}

export default function LongFormReading({ sections, }: { sections: ReadingSection[] }) {
    return (
        <div className="space-y-12">
            {sections.map((section, index) => (
                <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-28">
                    <h2 className="text-2xl-font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {section.heading}
                    </h2>

                    <div className="mt-5">
                        <Paragraphs content={section.content} />
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                        <ul className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-6">
                            {section.bullets.map((item) => (
                                <li key={item} className="flex gap-3 text-sm leading-7 leading-7 text-slate-700">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {section.code && (
                        <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 px-4 py-3">
                                <span className="text-sm font-semibold text-slate-100">
                                    {section.code.filename}
                                </span>

                                <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">
                                    {section.code.language}
                                </span>
                            </div>

                            <pre className="overflow-x-auto p-5 text-sm leading-7 text-slate-100">
                                <code>{section.code.source}</code>
                            </pre>
                            {section.code.explanation && (
                                <p className="border-t border-slate-800 px-5 py-4 text-sm leading-6 text-slate-300">
                                    {section.code?.explanation}
                                </p>
                            )}
                        </div>
                    )}

                    {section.image && (
                        <figure className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                            <Image
                                src={section.image.src}
                                alt={section.image.alt}
                                width={1600}
                                height={1200}
                                className="h-auto w-full rounded-xl object-contain"
                                sizes="(max-width: 768px) 100vw, 760px"
                            />
                            <figcaption className="px-2 pb-2 pt-3 text-sm leading-6 text-slate-500">
                                {section.image.caption}
                            </figcaption>
                        </figure>
                    )}

                    {section.callout && (
                        <aside className={`mt-6 rounded-xl border p-5 ${section.callout.tone === "warning" ? "border-amber-200 bg-amber-50" : section.callout.tone === "success" ? "border-emerald-200 bg-emerald-50" : "bg-blue-200 bg-blue-50"}`}>
                            <h3 className="font-semibold text-slate-900">
                                {section.callout.title}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-slate-700">
                                {section.callout.content}
                            </p>
                        </aside>
                    )}
                </section>
            ))}
        </div>
    );
}
