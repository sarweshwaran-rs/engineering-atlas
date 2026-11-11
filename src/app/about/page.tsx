import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Engineering Atlas and its approach to software engineering knowledge.",
};

const principles = [
  {
    title: "Understand the fundamentals",
    description:
      "Focus on the reasoning behind software engineering concepts rather than memorising definitions.",
  },
  {
    title: "Connect the concepts",
    description:
      "Understand how architecture, design patterns, databases and distributed systems relate to one another.",
  },
  {
    title: "Apply the knowledge",
    description:
      "Connect theoretical understanding with practical implementations and engineering projects.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-950 py-24 text-white">
        <div className="container-main">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            About Engineering Atlas
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            A place to understand software engineering beyond the code.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Engineering Atlas brings together software engineering concepts,
            design patterns, system architecture and practical implementations
            in one structured knowledge hub.
          </p>

          <Link
            href="/concepts"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore the knowledge hub →
          </Link>
        </div>
      </section>

      <section className="container-main py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Our approach
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950">
            Learn beyond definitions.
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Engineering Atlas is organised around understanding how software
            works, why engineering decisions matter and how different concepts
            are applied when building real systems.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="rounded-2xl border border-slate-200 p-7"
            >
              <span className="text-sm font-bold text-blue-600">
                0{index + 1}
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {principle.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
