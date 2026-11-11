import Link from "next/link";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Concepts", href: "/concepts" },
    { label: "Roadmaps", href: "/roadmaps" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
            <nav className="container-main flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
                        E
                    </span>

                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        Engineering <span className="text-blue-600">Atlas</span>
                    </span>
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        href="/search"
                        aria-label="Search Engineering Atlas"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-600"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-5 w-5"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>
                    </Link>

                    <Link
                        href="/contact"
                        className="hidden rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
                    >
                        Get in touch
                    </Link>

                    <details className="relative md:hidden">
                        <summary
                            aria-label="Open navigation menu"
                            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-slate-700"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="h-5 w-5"
                                aria-hidden="true"
                            >
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </summary>

                        <div className="absolute right-0 top-12 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                            {navigation.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <Link
                                href="/contact"
                                className="mt-2 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
                            >
                                Get in touch
                            </Link>
                        </div>
                    </details>
                </div>
            </nav>
        </header>
    );
}
