import Link from "next/link";

type SidebarItem = {
    label: string;
    href: string;
};

export default function Sidebar({
    title = "Explore",
    items,
}: {
    title?: string;
    items: SidebarItem[];
}) {
    return (
        <aside className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="font-bold text-slate-900">{title}</h2>

            <nav className="mt-4">
                <ul className="space-y-2">
                    {items.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
