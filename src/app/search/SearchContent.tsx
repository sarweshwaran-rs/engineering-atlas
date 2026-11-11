"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";
import { searchContent } from "@/lib/search";

export default function SearchContent() {
    const searchParams = useSearchParams();

    const query = searchParams.get("q") ?? "";
    const results = searchContent(query);

    return (
        <section className="container-main min-h-[65vh] py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Knowledge Search
            </p>

            <h1 className="mt-4 text-4xl font-bold text-slate-950">
                Search Engineering Atlas
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Find concepts, roadmaps and engineering projects.
            </p>

            <div className="mt-8 max-w-3xl">
                <SearchBar defaultValue={query} />
            </div>

            {query.trim() && (
                <div className="mt-12">
                    <h2 className="text-xl font-bold text-slate-900">
                        {results.length} result(s) for &quot;{query}&quot;
                    </h2>

                    {results.length > 0 ? (
                        <div className="mt-6 space-y-4">
                            {results.map((result) => (
                                <Link
                                    key={result.href}
                                    href={result.href}
                                    className="block rounded-xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-md"
                                >
                                    <span className="text-xs font-semibold text-blue-600">
                                        {result.category}
                                    </span>

                                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                                        {result.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        {result.description}
                                    </p>

                                    <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                                        View content →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="mt-6 rounded-xl bg-slate-50 p-6 text-slate-600">
                            No matching content found. Try another keyword.
                        </p>
                    )}
                </div>
            )}

            {!query.trim() && (
                <p className="mt-8 text-sm text-slate-500">
                    Enter a keyword to search the knowledge library.
                </p>
            )}
        </section>
    );
}