import type { Roadmap } from "./content-types"

export const roadmaps: Roadmap[] = [
    {
        slug: "software-engineering",
        title: "Software Engineering Roadmap",
        description: "A structured path from programming fundamentals through object-oriented design, software architecture, backend development, testing and delivery.",
        level: "Beginner to Advanced",
        duration: "6–12 months",
        topics: ["Programming", "OOP", "DSA", "SOLID", "Design Patterns", "APIs", "Databases", "Testing", "Deployment"],
        overview: "This roadmap develops the skills needed to design, implement, test and maintain software systems. It begins with programming fundamentals, then builds object-oriented reasoning and problem decomposition. From there, it moves into design principles, architectural boundaries, backend interfaces, persistence, quality attributes and production practices. The sequence is a guide rather than a fixed calendar: progress when you can explain and apply the concepts, not merely when a week has passed.",
        sections: [
            {
                heading: "How to use this roadmap",
                content: "For each stage, learn the concept, implement a small example, inspect how a real codebase applies it and record the trade-offs you observe. Avoid jumping directly to distributed systems or microservices before you can structure a maintainable single application. A strong engineering foundation is built by connecting programming, data modelling, design and operations.",
            },
            {
                heading: "What completion should look like",
                content: "By the end, you should be able to take a set of requirements, identify domain concepts, design a reasonable application structure, implement APIs, persist data safely, test important behaviour and explain how the application can be deployed and observed. The portfolio projects in Engineering Atlas can provide practical checkpoints for these skills.",
            },
        ],
        stages: [
            {
                title: "Stage 01 — Programming Fundamentals",
                description: "Learn to express solutions as programs and understand how execution, data and control flow fit together.",
                topics: ["Variables and Types", "Operators", "Control Flow", "Functions", "Collections", "Exceptions", "File I/O", "Debugging"],
                outcomes: [
                    "Break a problem into smaller operations and functions.",
                    "Choose appropriate data types and collections.",
                    "Trace execution and diagnose common errors.",
                    "Read and write files while handling expected failures.",
                ],
                suggestedPractice: "Build small command-line programs such as a file analyser, text statistics tool or task tracker. Add input validation and meaningful error messages.",
            },
            {
                title: "Stage 02 — Data Structures and Problem Solving",
                description: "Choose data structures based on the operations a program needs and reason about the cost of those operations.",
                topics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Hash Tables", "Trees", "Graphs", "Sorting", "Searching", "Big-O"],
                outcomes: [
                    "Explain time and space complexity for common operations.",
                    "Choose a collection based on lookup, insertion and traversal needs.",
                    "Implement and test basic algorithms.",
                    "Recognise when a simpler built-in collection is preferable to a custom structure.",
                ],
                suggestedPractice: "Solve a range of problems using arrays, maps, stacks, queues and trees. Explain the complexity of each solution rather than only presenting the code.",
            },
            {
                title: "Stage 03 — Object-Oriented Programming",
                description: "Organise behaviour and state around clear responsibilities, abstractions and collaborations between objects.",
                topics: ["Classes and Objects", "Encapsulation", "Abstraction", "Inheritance", "Polymorphism", "Interfaces", "Composition", "Generics"],
                outcomes: [
                    "Design classes with cohesive responsibilities.",
                    "Use interfaces to describe behaviour contracts.",
                    "Prefer composition when it models collaboration better than inheritance.",
                    "Explain dynamic dispatch and polymorphic behaviour.",
                ],
                suggestedPractice: "Model a small library, shopping cart or task domain. Refactor duplicated conditional logic into abstractions only when the domain variation justifies it.",
            },
            {
                title: "Stage 04 — Software Design Principles and Patterns",
                description: "Learn to manage dependencies, isolate change and choose patterns according to the design problem rather than memorising class diagrams.",
                topics: ["SOLID", "DRY and KISS", "Composition over Inheritance", "Factory Method", "Builder", "Adapter", "Decorator", "Facade", "Proxy", "Composite", "Bridge", "Flyweight"],
                outcomes: [
                    "Identify responsibilities and unstable dependencies.",
                    "Explain the intent, participants and trade-offs of common GoF patterns.",
                    "Refactor a concrete design problem using a pattern when appropriate.",
                    "Recognise when a pattern adds unnecessary indirection.",
                ],
                suggestedPractice: "Implement one small Java example for each pattern and write down the problem it solves, the collaboration between participants and the cost introduced by the solution.",
            },
            {
                title: "Stage 05 — Application Architecture and APIs",
                description: "Translate requirements into modules, API contracts and clear boundaries between transport, business rules and infrastructure.",
                topics: ["Functional Requirements", "Quality Attributes", "Layered Architecture", "Modular Monolith", "REST", "DTOs", "Validation", "Error Handling", "Authentication", "Authorisation"],
                outcomes: [
                    "Separate functional requirements from quality attributes and constraints.",
                    "Design resource-oriented HTTP endpoints and response contracts.",
                    "Separate controllers, services, repositories and persistence models.",
                    "Enforce authentication and resource-level authorisation on the server.",
                ],
                suggestedPractice: "Design a task-management API. Write the requirements first, then create endpoint contracts, DTOs, service operations and a domain model before expanding the implementation.",
            },
            {
                title: "Stage 06 — Databases and Data Integrity",
                description: "Model persistent data, enforce relationships and make multi-step operations correct under failure and concurrency.",
                topics: ["Relational Modelling", "Primary and Foreign Keys", "Normalisation", "Indexes", "Transactions", "Connection Pools", "N+1 Queries", "Pagination", "Migrations", "Backups"],
                outcomes: [
                    "Design one-to-many and many-to-many relationships.",
                    "Use constraints and transactions to protect data integrity.",
                    "Analyse indexes and query plans against real access patterns.",
                    "Choose offset or keyset pagination based on scale and ordering needs.",
                ],
                suggestedPractice: "Create a PostgreSQL schema for users, projects, memberships, tasks and comments. Add constraints, indexes for common queries and tests for transaction rollback.",
            },
            {
                title: "Stage 07 — Testing, Security and Reliability",
                description: "Verify expected behaviour and protect the system from invalid input, unauthorised access and partial failure.",
                topics: ["Unit Testing", "Integration Testing", "Test Doubles", "Password Hashing", "JWT or Sessions", "Input Validation", "Resource Authorisation", "Idempotency", "Optimistic Locking"],
                outcomes: [
                    "Test business rules independently from infrastructure.",
                    "Test endpoint behaviour with valid and invalid identities.",
                    "Prevent plaintext password storage and enforce backend permissions.",
                    "Reason about retries, duplicate requests and concurrent updates.",
                ],
                suggestedPractice: "Add tests for project ownership, task assignment, invalid transitions, duplicate requests and concurrent updates. Include negative security tests, not only successful paths.",
            },
            {
                title: "Stage 08 — Delivery and Operations",
                description: "Package, deploy and observe software so it can be run and maintained outside a developer's machine.",
                topics: ["Git", "CI", "Docker", "Environment Configuration", "Reverse Proxy", "Health Checks", "Logs", "Metrics", "Traces", "Cloud Deployment"],
                outcomes: [
                    "Build reproducible application artifacts and containers.",
                    "Configure environment-specific settings without committing secrets.",
                    "Expose health information and useful operational signals.",
                    "Explain deployment, rollback and recovery considerations.",
                ],
                suggestedPractice: "Containerise the task API, run it with PostgreSQL and Redis through Docker Compose, then add health checks, structured logs and telemetry before deploying it.",
            },
        ],
        keyOutcomes: [
            "Build maintainable applications with explicit responsibilities and boundaries.",
            "Design APIs and database schemas from requirements.",
            "Apply design patterns intentionally and explain their trade-offs.",
            "Test security, persistence and failure behaviour.",
            "Package and operate an application with repeatable deployment practices.",
        ],
    },
    {
        slug: "system-design",
        title: "System Design Roadmap",
        description: "Progress from requirements and quality attributes to scalable application architecture, load balancing, caching and database design.",
        level: "Intermediate to Advanced",
        duration: "3–6 months",
        topics: ["Requirements", "Quality Attributes", "Architecture", "Scalability", "Load Balancing", "Caching", "Databases", "Observability"],
        overview: "This roadmap follows the sequence of the supplied seven-day system-design notes. It begins by understanding the task-management domain and writing requirements, then identifies the quality attributes that shape the design. The next stages introduce scalability, stateless application instances, load balancing, cache strategies and relational database decisions. Use the same example system across the stages so each new concept connects to earlier decisions instead of becoming an isolated definition.",
        sections: [
            {
                heading: "How the seven topics connect",
                content: "Architecture is the organising decision. Requirements describe what the system must do; quality attributes describe how well it must do it. Scalability identifies how capacity grows. Load balancing distributes traffic among application instances. Caching reduces repeated reads and database work. Database design protects persistent state and supports query patterns. These topics are interdependent: for example, adding API instances increases potential database concurrency, while caching changes the freshness and consistency model.",
            },
            {
                heading: "Use the Task Management API as the running case study",
                content: "The source notes use a task-management domain with users, projects, memberships, tasks and comments. Keep this domain constant while studying each stage. At every step, ask what requirement motivates the design, what component is responsible, what can fail, how the behaviour is measured and what trade-off is introduced.",
            },
        ],
        stages: [
            {
                title: "Stage 01 — Architecture and Domain Understanding",
                description: "Define the system boundary, identify users and core data, and sketch the initial high-level architecture.",
                topics: ["System Overview", "Users and Roles", "Functional Requirements", "Non-Functional Requirements", "Core Data", "High-Level Architecture", "Application Layers"],
                outcomes: [
                    "Describe the task-management domain and its actors.",
                    "List core use cases and data entities.",
                    "Draw a client, load-balancer, application, Redis and PostgreSQL architecture.",
                    "Explain controller, service, repository and database responsibilities.",
                ],
                suggestedPractice: "Write a one-page system overview and draw the initial architecture before choosing framework-specific details.",
            },
            {
                title: "Stage 02 — Requirements and Workload Assumptions",
                description: "Turn the use cases into functional requirements and state measurable targets, constraints and assumptions.",
                topics: ["Registration and Login", "Project Management", "Membership", "Task Workflows", "Comments", "Resource Authorisation", "Pagination", "Workload Assumptions"],
                outcomes: [
                    "Describe each capability with actors, preconditions and expected results.",
                    "Define access rules for projects, tasks and comments.",
                    "Identify bounded collection endpoints and filters.",
                    "Separate planning assumptions from approved service targets.",
                ],
                suggestedPractice:
                    "Create an FR/NFR checklist and acceptance criteria. Resolve the different RPS planning figures in the source notes before load testing.",
            },
            {
                title: "Stage 03 — Quality Attributes and Trade-offs",
                description: "Convert words such as reliable, fast and available into metrics and design implications.",
                topics: ["Availability", "Latency Percentiles", "Throughput", "Reliability", "Durability", "Consistency", "Security", "Fault Tolerance", "Observability"],
                outcomes: [
                    "Calculate the downtime budget for a 99.9% monthly availability target.",
                    "Explain p50, p95 and p99 latency and why average latency can hide slow requests.",
                    "Distinguish reliability from durability and consistency.",
                    "Map logs, metrics and traces to operational questions.",
                ],
                suggestedPractice: "Create a quality-attribute table with targets, measurement methods and architecture implications for the API.",
            },
            {
                title: "Stage 04 — Scalability and Stateless Application Design",
                description: "Understand vertical and horizontal scaling and make application instances interchangeable.",
                topics: ["Vertical Scaling", "Horizontal Scaling", "Stateless APIs", "Shared State", "Indexing", "Connection Pooling", "Read Replicas", "Partitioning", "Sharding"],
                outcomes: [
                    "Compare scale-up and scale-out trade-offs.",
                    "Explain why local in-memory sessions complicate horizontal routing.",
                    "Identify database bottlenecks and candidate optimisation stages.",
                    "Explain replication lag and the operational cost of sharding.",
                ],
                suggestedPractice: "Run multiple API instances with shared Redis and PostgreSQL. Verify that consecutive requests can reach different instances without losing required state.",
            },
            {
                title: "Stage 05 — Load Balancing and Reverse Proxies",
                description: "Distribute traffic, route around unhealthy instances and understand Layer 4, Layer 7 and proxy responsibilities.",
                topics: ["Layer 4", "Layer 7", "Round Robin", "Weighted Round Robin", "Least Connections", "IP Hash", "Health Checks", "TLS Termination", "Session Affinity", "NGINX"],
                outcomes: [
                    "Compare common traffic-distribution algorithms.",
                    "Describe active and passive health checks.",
                    "Explain reverse-proxy responsibilities and TLS termination.",
                    "Describe how an API should behave when one instance fails.",
                ],
                suggestedPractice:  "Place NGINX in front of multiple API containers, add a health endpoint and simulate one API instance becoming unavailable.",
            },
            {
                title: "Stage 06 — Caching and Redis",
                description: "Choose cache candidates, implement cache-aside reads and design invalidation and failure behaviour.",
                topics: ["Cache Hit", "Cache Miss", "Cache Aside", "Write Through", "Write Behind", "TTL", "Invalidation", "Stampede", "Penetration", "Eviction"],
                outcomes: [
                    "Trace the cache hit and miss request paths.",
                    "Explain why database writes should trigger cache update or invalidation.",
                    "Choose appropriate keys and TTLs for selected resources.",
                    "Plan for stampedes, penetration, eviction and Redis failure.",
                ],
                suggestedPractice: "Cache selected project or task reads. Measure hit/miss behaviour and test invalidation after a successful update.",
            },
            {
                title: "Stage 07 — Database Design and Data Access",
                description: "Model relational data, protect writes with transactions and scale query access without returning unbounded result sets.",
                topics: ["Relational Schema", "Primary Keys", "Foreign Keys", "Relationships", "Normalisation", "Indexes", "Transactions", "N+1 Queries", "Pagination", "Replication", "Backups"],
                outcomes: [
                    "Create a schema for users, projects, memberships, tasks and comments.",
                    "Use constraints and transactions to preserve integrity.",
                    "Select indexes from common filters and ordering requirements.",
                    "Compare offset and keyset pagination and explain replica lag.",
                ],
                suggestedPractice: "Implement the PostgreSQL schema, inspect query plans, test transaction rollback and document a backup/restore procedure.",
            },
        ],
        keyOutcomes: [
            "Translate product needs into workload-aware architecture decisions.",
            "Explain the responsibilities and failure modes of each tier.",
            "Design stateless application instances behind a health-aware load balancer.",
            "Use Redis without making it the source of truth for critical data.",
            "Design PostgreSQL schemas and access patterns for correctness and measured scale.",
        ],
        references: [
            { label: "Day 1 — Architecture", url: "https://github.com/sarweshwaran-rs/task-management-advanced-backend-learning" },
        ],
    },
];

export function getRoadmapBySlug(slug: string): Roadmap | undefined {
    return roadmaps.find((roadmap) => roadmap.slug === slug);
}
