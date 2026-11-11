import Link from "next/link";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Concepts", href: "/concepts" },
      { label: "Roadmaps", href: "/roadmaps" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "About", href: "/about" },
      { label: "Search", href: "/search" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="container-main py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="text-xl font-bold text-white">
              Engineering <span className="text-blue-400">Atlas</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              A knowledge hub for understanding software engineering,
              architectural patterns, system design and practical development.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-white">{group.title}</h3>

              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition hover:text-blue-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 Engineering Atlas. All rights reserved.
          </p>
          <p>Built to understand. Designed to engineer.</p>
        </div>
      </div>
    </footer>
  );
}
