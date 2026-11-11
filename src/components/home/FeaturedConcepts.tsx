import Link from "next/link";
import { concepts } from "@/data/concepts";
import ConceptCard from "@/components/concepts/ConceptCard";

export default function FeaturedConcepts() {
    const featured = concepts.filter((concept) => concept.featured).slice(0, 4);

    return (
        <section className="section-padding">
            <div className="container-main">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Knowledge Library
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                            Featured concepts
                        </h2>

                        <p className="mt-3 max-w-xl leading-7 text-slate-600">
                            Explore essential ideas, principles and patterns in software engineering.
                        </p>
                    </div>

                    <Link 
                        href="/concepts"
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800">
                            View all concepts →
                        </Link>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {featured.map((concept) => (
                        <ConceptCard key={concept.slug} concept={concept} />
                    ))}
                </div>
            </div>
        </section>
    );
}
