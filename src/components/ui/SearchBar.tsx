export default function SearchBar({ defaultValue = "", placeholder = "Search concepts, projects and roadmaps..." }: { defaultValue?: string; placeholder?: string; }) {
    return (
        <form action="/search" method="get" className="w-full">
            <label htmlFor="site-search" className="sr-only">
                Search Engineering Atlas
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white p-2 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="ml-2 h-5 w-5 shrink-0 text-slate-400"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                </svg>

                <input
                    id="site-search"
                    type="search"
                    name="q"
                    defaultValue={defaultValue}
                    placeholder={placeholder}
                    className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-600 outline-none placeholder:text-slate-200"
                />

                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Search
                </button>
            </div>
        </form>
    );
}
