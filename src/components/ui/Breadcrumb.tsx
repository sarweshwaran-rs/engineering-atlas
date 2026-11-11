import Link from "next/link";

type BreadcrumbItem = {
    label: string;
    href?: string;
};

export default function BreadCrumb({items,} : {items: BreadcrumbItem[];}) {
    return (
        <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
                {items.map((item, index) => (
                    <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                        {index > 0 && (
                            <span aria-hidden="true" className="text-slate-400">/</span>
                        )}

                        {item.href && index != items.length - 1 ? (
                            <Link 
                                href={item.href}
                                className="text-slate-500 hover:text-blue-600">
                                    {item.label}
                                </Link>
                        ) : (
                            <span 
                                aria-current="page"
                                className="font-medium text-slate-900"
                            >
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
