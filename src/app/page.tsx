import Link from "next/link";
import Hero from "@/components/home/Hero";
import FeaturedConcepts from "@/components/home/FeaturedConcepts";
import LearningPath from "@/components/home/LearningPath";
import FeaturedProjects from "@/components/home/FeaturedProjects";

const categories = [
  {
    title: "Software Architecture",
    description: "Explore architectural styles, system boundaries and design decisions",
    icon: "🏗️",
    href: "/concepts",
  },
  {
    title: "Design Patterns",
    description: "Understand creational, structural design patterns",
    icon: "🧩",
    href: "/concepts",
  },
  {
    title: "System Design",
    description: "Learn caching, databases, scalability, load balancing and reliability.",
    icon: "⚙️",
    href: "/concepts",
  },
  {
    title: "Development Projects",
    description: "Connect engineering concepts with practical software implementations.",
    icon: "💻",
    href: "/projects",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <FeaturedConcepts />

      <LearningPath />

      <FeaturedProjects />
      
      <section className="section-padding">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase">
                Explore the Knowledge Hub
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Engineering starts with understanding.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Explore the core areas of software engineering from architectural principles to real-world implementations.
              </p>
            </div>

            <Link
              href="/concepts"
              className="shrink-0 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Browse all concepts →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group rounded-2xl border border-slate-200 bg-white bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <span className="text-3xl">{category.icon}</span>
                <h3 className="mt-6 text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {category.description}
                </p>
                <span className="mt-6 inline-block text-sm font-semibold text-blue-600">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-main">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase">
              How to learn
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              From fundamentals to practical engineering.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Build your understanding progressively.  Start with concepts, follow structured roadmaps, and apply what you learn through projects.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step:"01",
                title: "Undetstand",
                text: "Learn the fundamentals and the reasoning behind engineering decisions.",
              }, 
              {
                step: "02",
                title: "Explore",
                text: "Connect related concepts, patterns and architectural approaches.",
              },
              {
                step: "03",
                title: "Implement",
                text: "Apply our knowledge through practical projects and examples.",
              }
            ].map((item)=> (
              <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-7">
                <span className="text-sm font-bold text-blue-600">
                  STEP {item.step}
                </span>

                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main py-20">
        <div className="roundd-2xl bg-slate-950 px-7 py-14 text-center sm:px-12">
          <p className="text-sm font-semibold tracking-widest text-blue-400 uppercase">
            Start exploring
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Build a deeper understanding of software engineering.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Explore the concepts, discover the architecture and put your engineering knowledge into practice.
          </p>

          <Link
            href="/roadmaps"
            className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Start learning →
          </Link>
        </div>
      </section>
    </>
  );
}
