import { concepts } from "@/data/concepts";
import { projects } from "@/data/projects";
import { roadmaps } from "@/data/roadmaps";

export type SearchResult = {
    title: string;
    description: string;
    category: string;
    href: string;
    kind: "Concept" | "Project" | "Roadmap";
};

function normalise(value: string) : string {
    return value.toLocaleLowerCase().trim();
}

export function searchContent(query: string): SearchResult[] {
    const term = normalise(query);

    if (!term) return [];

    const conceptResults: SearchResult[] = concepts.filter((item) => {
        const searchable = [
            item.title,
            item.description,
            item.category,
            item.overview,
            ...item.tags,
            ...item.keyTakeaways,
            ...item.sections.flatMap((section) => [
                section.heading,
                section.content,
                ...(section.bullets ?? []),
                section.code?.source ?? "",
            ]),
        ].join(" ");
        return normalise(searchable).includes(term);
    }).map((item) => ({
        title: item.title,
        description: item.description,
        category: item.category,
        href: `/concepts/${item.slug}`,
        kind: "Concept" as const,
    }));

    const projectReults: SearchResult[] = projects.filter((project) => {
        const searchableText = [
            project.title,
            project.description,
            project.overview,
            project.category,
            ...project.technologies,
            ...project.features,
            ...project.architecture,
            ...project.learningOutcomes,
            ...project.sections.flatMap((section) => [
                section.heading,
                section.content,
                ...(section.bullets ?? []),
                section.code?.source ?? "",
            ]),
        ].join(" ");

        return normalise(searchableText).includes(term);
    }).map((project) => ({
        title: project.title,
        description: project.description,
        category: project.category,
        href: `/projects/${project.slug}`,
        kind: "Project" as const,
    }));

    const roadmapResults: SearchResult[] = roadmaps.filter((roadmap) => {
        const searchableText = [
            roadmap.title,
            roadmap.description,
            roadmap.overview,
            ...roadmap.topics,
            ...roadmap.keyOutcomes,
            ...roadmap.stages.flatMap((stage) => [
                stage.title,
                stage.description,
                ...stage.topics,
                ...stage.outcomes,
                stage.suggestedPractice ?? "",
            ]),
        ].join(" ")
        return normalise(searchableText).includes(term);
    }).map((roadmap) => ({
        title: roadmap.title,
        description: roadmap.description,
        category: "Learning Roadmap",
        href: `/roadmaps/${roadmap.slug}`,
        kind: "Roadmap" as const,
    }));


    return [...conceptResults, ...roadmapResults, ...projectReults];
}
