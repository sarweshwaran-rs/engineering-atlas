export type CodeExample = {
    filename: string;
    language: string;
    source: string;
    explanation?: string;
};

export type ReadingSection = {
    heading: string;
    content: string;
    bullets?: string[];
    code?: CodeExample;
    image?: {
        src: string;
        alt: string;
        caption: string;
    };
    callout?: {
        title: string;
        content: string;
        tone?: "info" | "warning" | "success";
    };
};

export type ReferenceLink = {
    label: string;
    url: string;
};

export type Concept = {
    slug: string;
    title: string;
    category: string;
    description: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    readTime: string;
    featured: boolean;
    tags: string[];
    overview: string;
    sections: ReadingSection[];
    illustration?: {
        src: string;
        alt: string;
        caption: string;
    };
    keyTakeaways: string[];
    references?: ReferenceLink[];
};

export type Project = {
    slug: string;
    title: string;
    description: string;
    category: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    technologies: string[];
    overview: string;
    features: string[];
    architecture: string[];
    repository: string;
    liveDemo?: string;
    sections: ReadingSection[];
    learningOutcomes: string[];
    references?: ReferenceLink[];
};

export type RoadmapStage = {
    title: string;
    description: string;
    topics: string[];
    outcomes: string[];
    suggestedPractice?: string;
};

export type Roadmap = {
    slug: string;
    title: string;
    description: string;
    level: string;
    duration: string;
    topics: string[];
    overview: string;
    stages: RoadmapStage[];
    sections: ReadingSection[];
    keyOutcomes: string[];
    references?: ReferenceLink[];
};
