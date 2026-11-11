import Link from "next/link";

const highlights = [
    {
        number: "01",
        title: "Software Architecture",
        description: "Understand how large software systems are structured.",
    },
    {
        number: "02",
        title: "Design Patterns",
        description: "Explore reusable solutions to recurring design problems.",
    },
    {
        number: "03",
        title: "System Design",
        description: "Learn scalability, reliability and distributed systems.",
    },
];

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-slate-50">
            <div className="pointer-events-none absolute inset-0 -z-10 grid-pattern opacity-50" />

            <div className="container-main grid min-h-[650px] items-center gap-16 py-20 lg:grid-cols-2">
                <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        Software Engineering Knowledge Hub
                    </div>

                    <h1 className="mt-7 max-w-2xl text-5xl leading-[1.12] font-bold tracking-tight text-slate-950 sm:text-6xl">
                        Understand the systems
                        <span className="text-blue-600"> behind software.</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                        Explore software engineering concepts, design patterns,
                        architecture and system design through structured explanations
                        and practical implementations.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="/concepts"
                            className="rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                        >
                            Explore Concepts →
                        </Link>

                        <Link
                            href="/roadmaps"
                            className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
                        >
                            Explore Roadmaps
                        </Link>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-500">
                        <span>Structured learning</span>
                        <span>Practical examples</span>
                        <span>Engineering-focused</span>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-5 rounded-3xl bg-blue-200/40 blur-3xl" />

                    <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-8">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                            <div>
                                <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                                    Engineering Knowledge
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-slate-900">
                                    Explore the foundations
                                </h2>
                            </div>

                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <span className="text-2xl">⌘</span>
                            </div>
                        </div>

                        <div className="mt-5 space-y-3">
                            {highlights.map((item) => (
                                <div
                                    key={item.number}
                                    className="group flex gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-blue-700 group-hover:bg-blue-100">
                                        {item.number}
                                    </span>

                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 rounded-xl bg-slate-950 p-5 text-white">
                            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                                The Engineering Mindset
                            </p>

                            <p className="mt-2 text-lg font-semibold">
                                Don&apos;t just learn how to build software. Understand why it works.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}