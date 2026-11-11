import ConceptCard from "@/components/concepts/ConceptCard";
import SearchBar from "@/components/ui/SearchBar";
import { concepts } from "@/data/concepts";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Concepts",
    description: "Explore software engineering concepts, design patterns and system design."
};

export default function ConceptsPage() {

    const categories = [...new Set(concepts.map((concept) => concept.category))];

    return (
        <section className="container-main min-h-[65vh] py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Knowledge Library
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Software Engineering Concepts
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Explore software architecture, design patterns, system design and engineering fundamentls.
            </p>

            <div className="mt-8 max-w-2xl">
                <SearchBar placeholder="Find a concept..." />
            </div>

            {categories.map((category) => {
                const categoryConcepts = concepts.filter(
                    (concept) => concept.category === category
                );

                return(
                    <div key={category} className="mt-14">
                        <h2 className="mb-6 text-2xl font-bold text-slate-800">
                            {category}
                        </h2>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {categoryConcepts.map((concept) => (
                                <ConceptCard  key={concept.slug} concept={concept} />
                            ))}
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
