import type { Metadata } from "next";
import { Suspense } from "react";

import SearchContent from "./SearchContent";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Engineering Atlas concepts, roadmaps and projects.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <section className="container-main min-h-[65vh] py-20">
          <p className="text-slate-500">Loading search...</p>
        </section>
      }
    >
      <SearchContent />
    </Suspense>
  );
}

