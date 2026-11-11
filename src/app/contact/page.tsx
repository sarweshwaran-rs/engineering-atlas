import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Connect with Engineering Atlas.",
};

export default function ContactPage() {
  return (
    <section className="container-main flex min-h-[65vh] flex-col justify-center py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
        Get in touch
      </p>

      <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
        Let&apos;s connect and explore engineering together.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Have a suggestion, feedback or an engineering topic worth exploring?
        Engineering Atlas is a growing knowledge hub, and new ideas are always welcome.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Link
          href="/concepts"
          className="rounded-xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-md"
        >
          <h2 className="font-bold text-slate-900">Suggest a topic</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Explore the existing knowledge library and identify topics worth adding.
          </p>
          <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
            Browse concepts →
          </span>
        </Link>

        <Link
          href="/projects"
          className="rounded-xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-md"
        >
          <h2 className="font-bold text-slate-900">Explore projects</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Discover practical implementations of software engineering concepts.
          </p>
          <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
            Browse projects →
          </span>
        </Link>
      </div>
    </section>
  );
}
