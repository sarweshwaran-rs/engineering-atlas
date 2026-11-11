import Link from "next/link";
import type { Concept } from "@/data/content-types";

export default function ConceptCard({ concept }: { concept: Concept }) {
    return (
        <Link
            href={`/concepts/${concept.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5"
        >
            <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {concept.category}
                </span>
                <span className="text-xs text-slate-500">{concept.readTime}</span>
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-blue-600">
                {concept.title}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                {concept.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
                {concept.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">
                    {concept.difficulty}
                </span>
                <span className="text-sm font-semibold text-blue-600">
                    Read article →
                </span>
            </div>
        </Link>
    );
}
