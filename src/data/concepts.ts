import type { Concept } from "./content-types";

export const concepts: Concept[] = [
    {
        slug: "software-architecture",
        title: "Software Architecture",
        category: "Architecture",
        description: "Understand how a system's major parts are organised, how they collaborate, and how architectural decisions influence quality attributes throughout the software lifecycle.",
        difficulty: "Intermediate",
        readTime: "16 min",
        featured: true,
        tags: ["Architecture", "System Design", "Maitainability", "Scalability"],
        overview: "Software architecture is the set of important structural decisions that shape a software system.  It describes the system's major elements, their responsibiliites,  the relationships between them, and the constraints that guide their evolution.  Architcture is not only a diagram: it is the reasoning behind boundaries, dependencies,  data ownership, communication and deployment choices.  A good architecture makes important qualities such as reliability, security, performance and maintainability achievable within the system's actual constraints.",
        sections: [
            {
                heading: "1. Architecture describes structure and decisions",
                content: "A software system can contain controllers, services, repositories, databases, queues, caches and external integrations.  Architecture explais why these elements exist, what each element owns, and how requests or events move between them.  The same technology can support very different architectures; selecting spring Boot or PostgreSQL does not, by itself, define the architecture.  The boundaries and dependency rules around those technologies are the architectural decisions.",
            },
            {
                heading: "2. Start with requirements, not fashionable technologies",
                content: "Functional requirements explain the capabilities users need.  Quality attributes explain how well those capabilities must operate: availability, latency, throughput, durability, security, scalability and maintainability.  Those quality goals influence the architecture.  For example, a service with a modest workload and a small team may benefit from a modular application before it needs independently deployed microservices.  An architecture should be justified by requirements and constraints rather than by the popularity of a technology.",
                bullets: [
                    "Identity users, use cases and important business workflows.",
                    "Capture measurable qualty targets and known constraints.",
                    "Identify data ownership, trust boundaries and failure points.",
                    "Record important decisions and the trade-offs behind them.",
                ],
            },
            {
                heading: "3. Separate responsibilites into clear boundaries",
                content: "A common application structure separates request handling, business rules and persistenc.  A controller translates HTTP input into an application operation.  A service coordinates business rules and transactions.  A repository encapsulates data access.  The purpose is not to create a  class for every sentence in a requirement; it is to keep reposnsibilites cohesive and dependencies understandable.  Larger applications can add moduels around business capabilites so that changes in one area do not unnecessarily affect unrelated areas.",
                code: {
                    filename: "Request flow",
                    language: "text",
                    source: "HTTP Request\n    |\n    v\nController\n    | validate and translate input\n    v\nService\n    | business rules and transaction\n    v\nRepository\n    |\n    v\n Database",
                    explanation: "This is a responsibility flow, not a requirement that every application must have exactly these classe or layers.",
                },
            },
            {
                heading: "4. Choose an architectural style deliberately",
                content: "Layered architecture groups code by technical responsibility.  A modular monolith deploys as one applicatio while preservig explicit internal modules.  Microservices split capabilities into independently deployable services and introduce network communication, distributed data ownership and operational coordination.  Event-driven architecture communicates through events and can reduce synchronous coupling, but requires careful handling of delivery, ordering, retries, and eventual consistency.  Hexagonal or ports-and-adapters architecture places application rules behind interfaces so infrasructure can be replaced without rewriting the core logic.",
            },
            {
                heading: "5. Apply the ideas to the Task Management API",
                content: "The supplied architecture notes begin with a modular application, PostgreSQL as the source of truth, Redis as a performance layer and message queue for asynchronous work.  The application can expose REST endpoints while keeping business logic inside services.  Stateless API instances can be placed behind a load balancer.  This design addresses maintainability first while leaving room for horizontal scaling.  Microservivces are deliberately not the starting point because their deployment and consistency costs are not justified automaticall.",
                callout: {
                    title: "Architecture is a set of trade-offs",
                    content: "More caching can lower latency and database load but creates invalidation and freshness concerns.  More service boundaries can enable independent deployments but increase network and operational complexity.",
                    tone: "info",
                },
            },
            {
                heading: "6. Validate architecture continuously",
                content: "Architecture should be tested against real change.  Review whether modules can be changed independently, whether autorization is enforced at the server boundar, whether database transactions protect related writes, and whether logs, metrics and traces provide enough context to diagnose failures.  Revisit decisions when workload, team size, security requirments or operational constraints change.  Architecture is not a one-time document produced before coding; it evolves as evidence accuulates.",
            },
        ],
        keyTakeaways: [
            "Architecture describes important structures, boundaries, dependencies and decisions.",
            "Quality attributes and constraints should guide architectural choices.",
            "A modular monolith is often a useful starting point before distributed-service complexity is justified.",
            "Document trade-offs and revisit decisions as the system evolves.",
        ],
        references: [
            { label: "Task Management System Architecture - Monolithic", url: "https://github.com/sarweshwaran-rs/task-management-advanced-backend-learning" },
        ],
    },
    {
        slug: "requirements-engineering",
        title: "Requirements Engineering",
        category: "Architecture",
        description: "Translate user needs into explicit functional behavior, measurable quality goals, constraints and assumptions that can guide design and verification.",
        difficulty: "Intermediate",
        readTime: "14 min",
        featured: true,
        tags: ["Requirements", "Functional Requirements", "NFR", "System Design"],
        overview: "Requirements engineering establishes what a system must do and the conditions under which it must operate.  Clear requirements reduce ambiguity between roduct expectations, implementation decisions and tests.  They also create traceable basis for architecture: a load-balancing decision should relate to an availability or capacity need, an authorization design should relate to explicit access rules.",
        sections: [
            {
                heading: "1. Functional requirements describe behavior",
                content: "A functional requirement states a capability or business rule.  In the Task Management API material, users can usually register and authenticate, manage profiles, create projects, add project members, create and asign tasks, chagne status and priority, and manage comments.  Each capability should specify the actor, preconditions, input, expected result and failure cases.  This makes the requirement testable instead of leaving developers to infer behavior from a feature name.",
                bullets: [
                    "An authenticated user can create a project and becomes its owner.",
                    "An authorised project member can create a task in that project.",
                    "A user can update their own comment, subject to the defined authorisation rules.",
                    "Task listing supports pagination and filters such as status, priority and assigne.",
                ],
            },
            {
                heading: "2. Non-Functional requirements describe system qualities",
                content: "Non-functional requirements describe how well the system must operate.  Examples include availability, latency, throughput, data durability, security, observability and maintainability.  They should be measurable where possible.  'Fast' is ambiguous; a percentile latency target provides a criterion that can be measured under a stated workoad.  NFRs are not secondary documentation: they strongly influence architecture and testing strategy.",
            },
            {
                heading: "3. State constraints and assumptions separately",
                content: "A constraint limits the solution space, such as Java and Spring Boot,PostgreSQL, Docker, REST APIs or a single- region initial deployment.  An assumption is a planning belief  that may need validation, such as 80% read and 20% write workload, or the expectation that users belong to multiple projecs.  Keeping these categoires separate pevents an assumption from being mistaken for a permanent technical requirement.",
            },
            {
                heading: "4. Make permissions explicit",
                content: "Authentication establishes who is making a request; authorisation decides what that identity may do to a particular resource. The requirements state that users cannot access projects they are not members of, cannot modify another user's profile without permission, and cannot modify another user's comment unless authorised. These checks must be enforced on the backend. Hiding a button in the frontend is not a security boundary.",
            },
            {
                heading: "5. Turn requirements into acceptance tests",
                content: "A requirement becomes useful when it can be verified. For each workflow, test the valid path and important negative cases. For project creation, verify the project and owner membership are created together. For task assignment, verify that the assignee belongs to the project. For pagination, verify stable ordering and bounded responses. For security, verify that a user cannot access another user's resources by changing an identifier in the URL.",
            },
            {
                heading: "6. Resolve conflicting planning figures explicitly",
                content: "The supplied architecture exercise and requirements notes contain different traffic figures: the initial architecture assumptions mention roughly 1,200 peak requests per second, while the requirement document gives a target of about 500 requests per second and 10,000 concurrently connected or active users.  Treat these as different planning snapshots, not as one reconciled guarantee.  Before implementation or performance testing, choose and record the currenly approved workloa baseline.",
                callout: {
                    title: "Source note",
                    content: "The 500 RPS fisture is stated in the requiremnets document; the approximately 1,200 RPS figure appears in the initial architecture assumption.  They need an explicit project decision before being treated as a single target.",
                    tone: "warning",
                },
            },
        ],
        keyTakeaways: [
            "Functional requirements describe capabilities; quality requirements describe operating characteristics.",
            "Constraints and assumptions should be labelled separately.",
            "Resource-level authorisation must be specified and tested on the server.",
            "Conflicting workload assumptions should be resolved through an explicit decision.",
        ],
    },
    {
        slug: "quality-attributes",
        title: "Quality Attributes in System Design",
        category: "System Design",
        description:
            "Understand availability, reliability, performance, scalability, security and the trade-offs that determine whether a system is fit for its workload.",
        difficulty: "Intermediate",
        readTime: "17 min",
        featured: true,
        tags: ["Availability", "Reliability", "Performance", "Observability"],
        overview:
            "Quality attributes describe how well a system performs its responsibilities rather than listing the responsibilities themselves. They are system characteristics that influence architecture, operations and acceptance criteria. These attributes frequently conflict: a design that improves freshness or consistency may add coordination, while a design that adds caching may improve latency but introduce stale data and invalidation complexity.",
        sections: [
            {
                heading: "1. Availability",
                content:
                    "Availability measures whether a system is operational and accessible. A commonly used calculation is uptime divided by total observed time. A 99.9% monthly availability target allows approximately 0.1% downtime. For a 30-day month, that is about 43.2 minutes. Availability planning therefore needs to consider instance failures, health checks, database availability, deployment procedures and recovery processes—not just whether an application process is running.",
                code: {
                    filename: "Availability calculation",
                    language: "text",
                    source: "Availability = Uptime / Total Time\n\n30 days = 43,200 minutes\n0.1% of 43,200 = 43.2 minutes downtime",
                },
            },
            {
                heading: "2. Performance and throughput",
                content:
                    "Performance describes how quickly the system responds. Latency percentiles are more informative than an average alone because averages can conceal slow tail requests. The supplied quality-attributes notes use p50 = 80 ms, p95 = 180 ms and p99 = 450 ms as an illustrative example. Throughput measures completed work over time; for APIs it is often expressed as requests per second. CPU, memory and database latency help explain where time is spent.",
                bullets: [
                    "p50 describes the median request latency.",
                    "p95 means 95% of measured requests complete within that latency.",
                    "p99 highlights the slowest tail of the request distribution.",
                    "RPS and QPS describe request and database-query throughput respectively.",
                ],
            },
            {
                heading: "3. Reliability and durability are related but different",
                content:
                    "Reliability means the system performs its intended function correctly and consistently. If an API returns 201 Created for a task, the task should actually have been persisted. Durability means successfully persisted data survives failures. Reliability spans the end-to-end operation; durability is particularly concerned with the persistence layer and recovery guarantees. A successful response before a safe commit can violate both expectations.",
            },
            {
                heading: "4. Scalability and fault tolerance",
                content:
                    "Scalability is the ability to handle increasing workload by adding resources. Vertical scaling increases the capacity of one machine; horizontal scaling adds instances. Horizontal scaling generally needs stateless application instances or shared state so any instance can handle a request. Fault tolerance is the ability to continue operating when components fail. Multiple application instances can improve tolerance to an individual instance failure, but they do not by themselves make the database or every dependency fault tolerant.",
            },
            {
                heading: "5. Security, consistency and maintainability",
                content:
                    "Security protects accounts, credentials, authorisation boundaries, APIs and sensitive data. Consistency describes what values clients observe after operations, especially when related data changes. Maintainability measures how easily engineers can understand, modify, test and operate the system. These attributes should be supported by explicit design: password hashing, encrypted transport, backend authorisation, transactions, clear modules, tests, configuration management and migration practices.",
            },
            {
                heading: "6. Observability makes system behaviour diagnosable",
                content:
                    "Observability allows engineers to understand what is happening inside a running system. The three major pillars are logs, metrics and traces. Metrics show aggregate behaviour such as request count, latency and error rate. Logs provide event context. Distributed traces connect work across application and dependency boundaries, helping identify where a request spends time or fails. Contextual identifiers are useful, but logs must not expose tokens, passwords or secrets.",
            },
            {
                heading: "7. Quality goals for the Task Management API",
                content:
                    "The supplied requirements identify a 99.9% monthly availability target, p50 latency below 100 ms, p95 below 200 ms, p99 below 500 ms, and an approximate peak throughput target of 500 RPS. These are planning targets, not verified production measurements. Performance tests should state the workload, data volume, deployment shape and observation window used to evaluate them.",
                callout: {
                    title: "A target is not evidence",
                    content:
                        "A requirement such as p95 below 200 ms becomes credible only after repeatable testing under a documented workload and environment.",
                    tone: "info",
                },
            },
        ],
        keyTakeaways: [
            "Availability, reliability and durability describe different system properties.",
            "Measure latency with percentiles and throughput with a defined workload.",
            "Horizontal scaling depends on instance interchangeability and shared state design.",
            "Logs, metrics and traces complement one another; none replaces the others.",
        ],
    },
    {
        slug: "scalability",
        title: "Scalability",
        category: "System Design",
        description:
            "Explore vertical and horizontal scaling, stateless application design, database bottlenecks, indexing, connection pooling, replicas, partitioning and sharding.",
        difficulty: "Intermediate",
        readTime: "18 min",
        featured: true,
        tags: ["Horizontal Scaling", "Vertical Scaling", "Stateless", "Database"],
        overview:
            "Scalability is the ability of a system to handle increasing workload by adding resources. Workload can increase through more users, requests, stored data, concurrent connections, larger payloads or background jobs. Scaling is not just adding servers: it requires understanding which resource is constrained, which work can be distributed, and where shared dependencies become bottlenecks.",
        sections: [
            {
                heading: "1. Vertical scaling",
                content:
                    "Vertical scaling increases the capacity of an existing machine, for example by increasing CPU and memory. It is conceptually simple and often requires fewer application changes because the system still runs on one larger host. Its limits are the maximum capacity of the machine, cost and the fact that the machine remains a failure dependency. Vertical scaling can be a sensible first response when the workload and operational model are still simple.",
            },
            {
                heading: "2. Horizontal scaling",
                content:
                    "Horizontal scaling adds more instances and distributes work among them. A load balancer can route requests to App 1, App 2 and App 3, and more instances can be added as capacity needs rise. It can improve capacity incrementally and reduce dependence on one application server. The trade-off is additional infrastructure and distributed-system complexity, including shared state, connection budgets, deployment coordination and failure handling.",
            },
            {
                heading: "3. Why stateless application instances matter",
                content:
                    "An application instance is stateless when it does not depend on its local memory for important user state that must be available to another instance. If a session exists only in App 1's RAM, a later request routed to App 2 may not find it. Persisting appropriate shared state in a database, Redis or an external session store allows application instances to remain interchangeable. Statelessness does not mean the entire system stores no state; it means state is not trapped in an individual application process.",
                code: {
                    filename: "Stateless request distribution",
                    language: "text",
                    source: "Client\n  |\nLoad Balancer\n  |---- App 1 ----|\n  |---- App 2 ----|---- Shared state (Redis / PostgreSQL)\n  |---- App 3 ----|",
                },
            },
            {
                heading: "4. The database often becomes the next bottleneck",
                content:
                    "Adding application instances can increase the number of concurrent database requests. The database may become constrained before the application layer. The supplied scalability notes list indexing, query optimisation, connection pooling, caching, read replicas, partitioning and sharding as possible techniques. They should be introduced based on measured bottlenecks and query patterns rather than automatically.",
            },
            {
                heading: "5. Indexing and connection pooling",
                content:
                    "An index can help PostgreSQL locate rows that match common filters without scanning the entire table. For example, a query filtering tasks by project_id may benefit from an index on that column. A composite index on (project_id, status) may help a common query that filters by both values; index order and usefulness must be checked against actual query plans. Connection pooling reuses a bounded set of database connections instead of continuously opening new ones for every request. Pool limits must be sized with the database's total connection capacity in mind.",
                code: {
                    filename: "Example indexes",
                    language: "sql",
                    source: "CREATE INDEX idx_tasks_project_id\nON tasks(project_id);\n\nCREATE INDEX idx_tasks_project_status\nON tasks(project_id, status);",
                    explanation:
                        "These are examples from the supplied learning notes. Validate them against the application's actual query patterns and EXPLAIN plans.",
                },
            },
            {
                heading: "6. Read replicas, partitioning and sharding",
                content:
                    "Read replicas can serve selected read traffic while the primary database handles writes. Replication lag means a replica may not immediately show a recent write, so read-after-write behaviour must be considered. Partitioning divides a large table into smaller physical partitions and can help with large datasets and lifecycle management. Sharding distributes data across multiple database nodes; it adds routing, operational and cross-shard query complexity. These are later-stage strategies, not default optimisations for every project.",
            },
            {
                heading: "7. Apply scaling strategies in stages",
                content:
                    "For the Task Management API, start with stateless Spring Boot instances, a load balancer, PostgreSQL connection pooling and appropriately designed queries. Add indexes based on observed query patterns. Use Redis for repeated reads that have a clear freshness and invalidation policy. Only consider replicas, partitioning or sharding when measurements show that simpler techniques are insufficient. This staged approach keeps complexity proportional to the workload.",
            },
        ],
        keyTakeaways: [
            "Vertical scaling increases one machine's capacity; horizontal scaling adds instances.",
            "Stateless application instances can be routed interchangeably.",
            "Database scaling should begin with query analysis, indexes and connection management.",
            "Replicas, partitioning and sharding introduce consistency and operational trade-offs.",
        ],
    },
    {
        slug: "load-balancing",
        title: "Load Balancing",
        category: "System Design",
        description:
            "Learn how load balancers distribute incoming traffic, perform health checks and provide a stable entry point to horizontally scaled application instances.",
        difficulty: "Intermediate",
        readTime: "17 min",
        featured: true,
        tags: ["Networking", "NGINX", "Reverse Proxy", "Availability"],
        overview:
            "A load balancer distributes incoming traffic across multiple backend instances. Without it, a single server can become a bottleneck and a single point of failure. A load balancer can provide one entry point, route traffic among healthy instances and allow application capacity to grow horizontally. Its routing algorithm and health-check strategy should match the workload and deployment environment.",
        sections: [
            {
                heading: "1. Layer 4 and Layer 7 load balancing",
                content:
                    "Layer 4 load balancing operates at the transport layer and uses information such as TCP or UDP, IP addresses and ports. Layer 7 load balancing operates at the application layer and can inspect HTTP information such as hostnames, URL paths, headers and cookies. Layer 7 routing can direct different paths to different services, while Layer 4 routing works with lower-level connection information.",
            },
            {
                heading: "2. Understand common distribution algorithms",
                content:
                    "Round robin sends requests to instances sequentially. Weighted round robin assigns different proportions of traffic to instances with different capacities. Least connections chooses an instance with fewer active connections. IP hash uses a client's IP address to select an instance and can provide affinity, but may cause uneven distribution. No algorithm guarantees uniform work when requests have very different costs or when traffic is uneven.",
                bullets: [
                    "Round robin: simple sequential distribution.",
                    "Weighted round robin: account for different instance capacities.",
                    "Least connections: consider active connection counts.",
                    "IP hash: provide deterministic affinity, with a risk of imbalance.",
                ],
            },
            {
                heading: "3. Health checks prevent routing to unhealthy instances",
                content:
                    "A load balancer should avoid sending new traffic to instances that are not ready to serve requests. Active health checks periodically call a health endpoint. Passive checks observe failures in real traffic. In the Task Management API example, an endpoint such as GET /actuator/health can provide health information. A robust deployment should distinguish liveness from readiness where the platform supports those concepts, and should avoid declaring an instance healthy merely because its process exists.",
                code: {
                    filename: "Health-check outcome",
                    language: "text",
                    source: "Load Balancer\n  |-- App 1: HEALTHY  -> receive traffic\n  |-- App 2: HEALTHY  -> receive traffic\n  |-- App 3: FAILED   -> remove from rotation",
                },
            },
            {
                heading: "4. Reverse proxy responsibilities",
                content:
                    "A reverse proxy sits between clients and backend servers. In addition to forwarding requests, it can provide routing, TLS termination, load balancing, compression, request filtering and header manipulation. NGINX is one example. TLS termination may happen at the proxy, but whether the internal hop uses HTTP or HTTPS depends on the deployment's security requirements and trust boundaries.",
            },
            {
                heading: "5. Session affinity versus stateless APIs",
                content:
                    "Session affinity, also called sticky sessions, attempts to route requests from the same client to the same server. It can be useful for systems that retain session state locally, but it reduces routing flexibility and does not solve state loss when an instance fails. The supplied Task Management API design prefers stateless API instances with shared state, so sticky sessions are unnecessary for the intended model.",
            },
            {
                heading: "6. Failure scenario and request flow",
                content:
                    "If App 1 fails while App 2 and App 3 remain healthy, the load balancer should remove App 1 from rotation and continue routing requests to the healthy instances. This improves resilience at the application tier. It does not guarantee end-to-end availability if PostgreSQL, Redis, DNS, the network or the load balancer itself is unavailable. A complete availability design examines every critical dependency.",
                code: {
                    filename: "Task API request path",
                    language: "text",
                    source: "Client\n  |\n  v\nNGINX / Load Balancer\n  |---- Spring Boot API 1\n  |---- Spring Boot API 2\n  |---- Spring Boot API 3\n          |\n          +---- Redis\n          +---- PostgreSQL",
                },
            },
        ],
        keyTakeaways: [
            "A load balancer distributes traffic and routes around unhealthy instances.",
            "Layer 4 and Layer 7 operate with different levels of protocol information.",
            "Health checks are essential, but dependency failures must also be considered.",
            "Stateless API instances reduce the need for sticky sessions.",
        ],
    },
    {
        slug: "caching",
        title: "Caching in System Design",
        category: "System Design",
        description:
            "Understand cache hits, misses, cache-aside, write strategies, TTL, invalidation, stampedes, penetration, eviction and Redis failure handling.",
        difficulty: "Intermediate",
        readTime: "19 min",
        featured: true,
        tags: ["Redis", "Performance", "Cache Aside", "Consistency"],
        overview:
            "Caching stores frequently accessed data in a faster storage layer so the application can avoid repeating expensive work or database reads. It can lower latency, increase throughput and reduce database load. A cache is normally a performance layer rather than the source of truth. The central design challenge is deciding what to cache, how long to keep it, and how to prevent stale or missing entries from creating correctness or availability problems.",
        sections: [
            {
                heading: "1. Cache hit and cache miss",
                content:
                    "A cache hit occurs when the requested key exists and can be returned from the cache. A cache miss occurs when the key is absent or expired; the application must retrieve the data from the authoritative store and may then populate the cache. The benefit depends on hit rate, lookup overhead, serialization cost and the cost of the operation being avoided. Adding a cache to a rarely accessed or inexpensive query can make the system more complex without meaningful improvement.",
                code: {
                    filename: "Cache-aside read path",
                    language: "text",
                    source: "Application -> Redis\n                 |\n          HIT ----+----> Return cached value\n          MISS -> PostgreSQL -> Redis.set(key, value) -> Return",
                },
            },
            {
                heading: "2. Cache-aside is an application-managed strategy",
                content:
                    "In cache-aside, the application checks the cache first. If the value exists, it returns it. If not, it queries the database, stores the result in the cache and returns the result. The cache does not automatically know which database records changed. The application owns the read-through sequence and must also decide how writes affect cached entries.",
                code: {
                    filename: "Cache-aside pseudocode",
                    language: "text",
                    source: "data = redis.get(key)\nif data exists:\n    return data\n\ndata = database.query()\nredis.set(key, data, ttl)\nreturn data",
                },
            },
            {
                heading: "3. Write-through and write-behind trade-offs",
                content:
                    "In a write-through approach, an application writes through the cache layer to the database so cached values are kept relatively fresh, at the cost of additional coupling and write latency. In write-behind, the cache accepts updates and a background process persists them later. That can make writes appear fast, but data may be lost if the cache fails before persistence. The supplied learning notes caution that write-behind is usually inappropriate for critical task data unless carefully designed.",
            },
            {
                heading: "4. TTL and cache invalidation",
                content:
                    "TTL means time to live: an entry expires after a configured duration. TTL limits how long an old value remains available, but does not guarantee that all data is fresh throughout that duration. Invalidation removes or refreshes an entry when the underlying record changes. For example, if a task's status changes from TODO to COMPLETED, a cached task or task-list entry may continue returning TODO unless it is updated or invalidated. Cache invalidation is therefore part of the data consistency design, not merely a Redis setting.",
            },
            {
                heading: "5. Choose cache candidates and keys deliberately",
                content:
                    "The supplied Task Management API notes identify user profiles, project metadata, project membership and frequently accessed task lists as possible cache candidates. Be careful with highly volatile data and security-sensitive authorisation decisions. Cache keys should be predictable and unambiguous, for example user:123, project:456 or project:456:tasks:page:1. Include parameters that change the result, such as page, filter or tenant, so unrelated query results cannot collide.",
            },
            {
                heading: "6. Cache stampede and cache penetration",
                content:
                    "A cache stampede occurs when a popular entry expires and many requests simultaneously miss the cache and hit the database. Possible mitigations include request coalescing, locking, jittered TTLs, background refresh and cache warming. Cache penetration occurs when clients repeatedly request data that does not exist, causing repeated misses and database lookups. Negative caching, input validation and rate limiting can reduce the impact.",
            },
            {
                heading: "7. Eviction and Redis failure",
                content:
                    "Redis has finite memory. When memory is constrained, configured eviction policies determine which keys may be removed; examples include least recently used and least frequently used policies. Redis should not automatically become the source of truth for task records. In the supplied architecture, PostgreSQL is the source of truth and Redis is a performance layer. If Redis fails, the application may fall back to PostgreSQL where the operation permits it, with higher latency and additional database load. That fallback itself should be tested and protected against overload.",
                callout: {
                    title: "Source-of-truth rule",
                    content:
                        "PostgreSQL owns durable task data. Redis accelerates selected reads; it should not be the only place where critical task changes exist.",
                    tone: "success",
                },
            },
        ],
        keyTakeaways: [
            "A cache improves performance only when the access pattern and avoided work justify it.",
            "Cache-aside makes the application responsible for reads and invalidation.",
            "TTL helps bound staleness but does not replace a consistency strategy.",
            "Design for stampedes, penetration, eviction and Redis failure.",
        ],
    },
    {
        slug: "database-design",
        title: "Database Design for Backend Systems",
        category: "System Design",
        description:
            "Explore relational modelling, keys, relationships, normalisation, indexes, transactions, connection pools, query planning, pagination, replication and backups.",
        difficulty: "Intermediate",
        readTime: "21 min",
        featured: true,
        tags: ["PostgreSQL", "Schema Design", "Indexing", "Transactions"],
        overview:
            "The database is a major persistent component of a backend system. For the Task Management API, PostgreSQL is the source of truth for users, projects, memberships, tasks and comments. Database design determines how these entities relate, how integrity is enforced, how queries are served and how persisted data is recovered. Good database design balances correctness and query performance with write cost and operational complexity.",
        sections: [
            {
                heading: "1. Model entities and relationships",
                content:
                    "The supplied schema notes identify users, projects, project_members, tasks and comments. A user can own multiple projects; a project contains many tasks; a project can have many users and users can belong to many projects; a task can have many comments. The many-to-many relationship between users and projects is represented by a junction table such as project_members. This table can also store membership-specific attributes such as role and creation time.",
                code: {
                    filename: "Core relationships",
                    language: "text",
                    source: "User 1 -------- N Projects\nProject 1 ----- N Tasks\nProject N ----- N Users (project_members)\nTask 1 -------- N Comments",
                },
            },
            {
                heading: "2. Primary keys and foreign keys protect identity and relationships",
                content:
                    "A primary key uniquely identifies a row, using an integer or UUID depending on the design. A foreign key references a row in another table and lets the database enforce relational integrity. For example, projects.owner_id can reference users.id and tasks.project_id can reference projects.id. Database constraints are valuable because they protect data integrity even when writes originate from different application code paths.",
            },
            {
                heading: "3. Normalisation reduces duplication",
                content:
                    "Normalisation aims to avoid storing the same facts repeatedly. If every task row copied project_name, project_owner_name and project_description, updates could leave inconsistent copies. Storing project information in the projects table and referencing it from tasks through project_id preserves one authoritative project record. Normalisation is not an end in itself; denormalisation may be considered for measured read patterns, but it creates a consistency responsibility.",
            },
            {
                heading: "4. Indexes accelerate selected reads but add write cost",
                content:
                    "An index helps the database locate matching rows efficiently. A query that commonly filters tasks by project_id may benefit from an index on that column. If a frequent query filters by project_id and status together, a composite index may help. Indexes consume disk space and require maintenance; they can slow inserts, updates and deletes because index structures must also be maintained. Do not create an index for every column. Inspect actual query patterns and query plans before choosing indexes.",
                code: {
                    filename: "Illustrative PostgreSQL indexes",
                    language: "sql",
                    source: "CREATE INDEX idx_tasks_project_id\nON tasks(project_id);\n\nCREATE INDEX idx_tasks_project_status\nON tasks(project_id, status);",
                },
            },
            {
                heading: "5. Transactions protect multi-record operations",
                content:
                    "A transaction groups related operations into an atomic unit. Creating a project and establishing its owner membership should succeed together or fail together. If one insert succeeds but the other fails, the database should roll back the entire operation. Transactions are also relevant to task assignment and related state changes. Choose transaction boundaries around one logical business operation, and avoid holding transactions open while waiting on unrelated remote services.",
                code: {
                    filename: "Atomic project creation",
                    language: "text",
                    source: "BEGIN;\n  INSERT INTO projects (...);\n  INSERT INTO project_members (...);\nCOMMIT;\n\n-- If an operation fails: ROLLBACK;",
                },
            },
            {
                heading: "6. Connection pooling and query optimisation",
                content:
                    "Opening a database connection for every request is expensive. A connection pool such as HikariCP reuses a bounded number of connections. Pool sizing needs to account for all application instances and the database's total connection budget. Query optimisation also includes selecting only the columns needed, avoiding unbounded reads, and addressing N+1 query patterns with suitable fetch joins, entity graphs, explicit joins, batch fetching or projections depending on the ORM and use case.",
            },
            {
                heading: "7. Pagination controls response size",
                content:
                    "A task endpoint should not return hundreds of thousands of rows in one response. Offset pagination is straightforward: LIMIT and OFFSET select a bounded page. Very large offsets can become expensive because the database may need to walk past many rows. Keyset or cursor pagination uses the last seen ordering key to continue from a position and can be more efficient for large sequential result sets. Stable ordering is important for both approaches.",
                code: {
                    filename: "Offset and keyset examples",
                    language: "sql",
                    source: "-- Offset pagination\nSELECT id, title, status\nFROM tasks\nORDER BY id\nLIMIT 50 OFFSET 1000;\n\n-- Keyset pagination\nSELECT id, title, status\nFROM tasks\nWHERE id > 1000\nORDER BY id\nLIMIT 50;",
                },
            },
            {
                heading: "8. Replication, backups and recovery",
                content:
                    "A primary database handles writes while read replicas can serve selected read traffic. Replication may introduce lag, so a read immediately after a write may not be visible on a replica. Backups and point-in-time recovery are important, but a backup strategy is incomplete until restoration is tested. Recovery procedures should define acceptable data loss and recovery time for the system's requirements.",
            },
        ],
        keyTakeaways: [
            "Model relationships explicitly and use constraints to protect integrity.",
            "Indexes are workload-specific and impose write and storage costs.",
            "Use transactions for related changes that must commit atomically.",
            "Bound result sets, choose pagination based on data size, and test recovery procedures.",
        ],
    },
    {
        slug: "singleton-pattern",
        title: "Singleton Pattern",
        category: "Design Patterns",
        description:
            "Understand the creational pattern that restricts a class to one instance within a defined application scope and provides a shared access point.",
        difficulty: "Beginner",
        readTime: "11 min",
        featured: true,
        tags: ["Creational", "Java", "OOP", "Instance Control"],
        overview:
            "The Singleton pattern controls instance creation so that a class has one shared instance and a known access point. It is useful only when one shared instance is a real requirement. It should not be used merely to make an object globally accessible. In managed applications, dependency-injection scopes often provide a clearer lifecycle mechanism than hand-written global access.",
        sections: [
            {
                heading: "1. The problem: repeated instances of shared state",
                content:
                    "Some objects represent resources or configuration that are intended to be shared within an application context. Creating independent copies may lead to duplicated state or unnecessary resource use. A Singleton makes the creation policy explicit by preventing arbitrary construction and exposing a controlled access method. The scope matters: one instance per classloader or process is not the same as one instance across multiple servers or containers.",
            },
            {
                heading: "2. The structure of a Singleton",
                content:
                    "A typical implementation uses a private constructor, a private static instance and a public static access method. The class itself controls when the instance is created. In Java, an enum singleton is often a robust simple option because the language provides serialisation and reflection protections for enum constants. Lazy initialisation and concurrency need careful consideration when using a manually managed instance.",
                code: {
                    filename: "Initialization-on-demand holder",
                    language: "java",
                    source: "public final class AppConfig {\n    private AppConfig() {}\n\n    private static class Holder {\n        private static final AppConfig INSTANCE = new AppConfig();\n    }\n\n    public static AppConfig getInstance() {\n        return Holder.INSTANCE;\n    }\n}",
                    explanation:
                        "The nested holder class is initialized when first referenced, and Java class initialization provides thread-safe initialization.",
                },
            },
            {
                heading: "3. Thread safety and lifecycle are part of the design",
                content:
                    "A naive lazy singleton that checks instance == null and then constructs an object can create multiple instances when two threads enter simultaneously. Synchronization, eager initialization, a holder idiom or enum-based implementation can avoid common initialization races. Even if instance creation is safe, mutable fields inside a singleton still need their own concurrency strategy. A single object does not automatically make its operations thread-safe.",
            },
            {
                heading: "4. Where it can be appropriate",
                content:
                    "A process-wide immutable configuration snapshot or a carefully designed shared registry can be candidates. Many application services are already managed as singleton-scoped beans by a dependency-injection container. That is usually preferable because the container manages construction, dependencies, testing and lifecycle. Avoid using Singleton for request-specific state, user sessions or data that must be shared across multiple application instances.",
            },
            {
                heading: "5. Trade-offs and testing concerns",
                content:
                    "A Singleton can reduce duplicated instances, but it also creates global state and hidden dependencies. Tests may influence one another if the singleton retains mutable state. It can make replacement or parallel test execution harder. Consider whether constructor injection of a shared service would achieve the same reuse while keeping dependencies explicit.",
            },
        ],
        keyTakeaways: [
            "Singleton controls instance creation; it does not mean one instance across an entire distributed deployment.",
            "Thread-safe initialization does not make mutable methods thread-safe.",
            "Prefer dependency-injection scopes when the application framework already manages object lifetimes.",
            "Avoid global mutable state and request-specific data in a Singleton.",
        ],
    },
    {
        slug: "factory-method-pattern",
        title: "Factory Method Pattern",
        category: "Design Patterns",
        description:
            "Delegate the creation of a product to creator implementations so client code depends on abstractions rather than concrete constructors.",
        difficulty: "Intermediate",
        readTime: "13 min",
        featured: true,
        tags: ["Creational", "Java", "Polymorphism", "OOP"],
        overview:
            "Factory Method is a creational design pattern that defines an interface for creating an object while allowing subclasses or concrete creators to decide which product implementation is instantiated. The goal is to separate the code that uses a product from the concrete class-selection decision. It is useful when product variation is meaningful and likely to grow, not simply as a wrapper around every constructor call.",
        sections: [
            {
                heading: "1. The problem: client code knows too much about construction",
                content:
                    "Suppose an application directly creates EmailSender, SmsSender or PushSender objects throughout the codebase. Every caller that chooses a concrete class becomes coupled to that implementation. Adding a new notification channel may require editing many client classes. A factory method moves the construction decision behind a creator abstraction so the client works with a common product interface.",
            },
            {
                heading: "2. Participants and collaboration",
                content:
                    "The Product defines the common interface. Concrete Products implement it. The Creator declares the factory method and usually contains business logic that works with the Product abstraction. Concrete Creators override the factory method to return a particular Concrete Product. This preserves the relationship between creation and use without forcing every client to depend on each implementation class.",
                code: {
                    filename: "Notification Factory Method",
                    language: "java",
                    source: "interface Notification {\n    void send(String message);\n}\n\nfinal class EmailNotification implements Notification {\n    public void send(String message) { /* send email */ }\n}\n\nabstract class NotificationCreator {\n    protected abstract Notification createNotification();\n\n    public void notifyUser(String message) {\n        Notification notification = createNotification();\n        notification.send(message);\n    }\n}\n\nfinal class EmailCreator extends NotificationCreator {\n    protected Notification createNotification() {\n        return new EmailNotification();\n    }\n}",
                },
            },
            {
                heading: "3. Why polymorphism matters",
                content:
                    "The creator's business operation calls the factory method and then uses the returned Product through its interface. The operation does not need to know whether it received an email, SMS or push implementation. A different creator supplies a different product. This is an application of programming to an abstraction: callers depend on the stable contract while concrete construction varies behind it.",
            },
            {
                heading: "4. Factory Method versus a simple static factory",
                content:
                    "A static factory method is a convenient named method that returns an object; it is not automatically the GoF Factory Method pattern. The classic pattern relies on creator polymorphism so subclasses or concrete creators determine which product gets created. Static factories can still be excellent design choices when that variation does not need a hierarchy. Choose the least complex mechanism that solves the actual construction problem.",
            },
            {
                heading: "5. When to use it and when not to",
                content:
                    "Use Factory Method when a framework or application has a stable workflow but needs different product implementations, such as exporters, notification channels or document parsers. Avoid it when there are only one or two simple constructions and no meaningful extension point. An unnecessary creator hierarchy can make a small program harder to follow than direct construction.",
            },
        ],
        keyTakeaways: [
            "Factory Method delegates product selection to creator implementations.",
            "Clients should use the product abstraction rather than concrete product classes.",
            "A static factory method is not automatically the GoF Factory Method pattern.",
            "Use the pattern when product variation justifies the additional structure.",
        ],
    },
    {
        slug: "builder-pattern",
        title: "Builder Pattern",
        category: "Design Patterns",
        description:
            "Construct complex objects step by step with readable configuration, optional parameters and validation before the completed object is returned.",
        difficulty: "Intermediate",
        readTime: "18 min",
        featured: true,
        tags: ["Creational", "Java", "Object Construction", "Immutability"],
        overview:
            "The Builder pattern separates the construction process from the final object. It is particularly useful when an object has several required values, many optional settings or validation rules. Instead of passing a long list of positional constructor arguments, the client describes the desired configuration through named builder methods and calls build() when the object is ready. The supplied Builder guide uses a Computer with CPU, RAM and an optional Bluetooth setting to demonstrate the idea.",
        sections: [
            {
                heading: "1. The problem: telescoping constructors and unclear arguments",
                content:
                    "A constructor with many parameters becomes difficult to read, especially when several values share the same type or when booleans represent optional features. A call such as new Computer(" +
                    '"Intel i5", "16GB", "512 SSD", true, false' +
                    ") does not explain the meaning of each boolean. Overloaded constructors can create a telescoping-constructor problem: every additional optional combination requires another overload or a confusing parameter set. The Builder pattern gives each setting a descriptive method name.",
            },
            {
                heading: "2. The core idea: configure, validate and build",
                content:
                    "The client starts with a builder, supplies required and optional settings in a readable sequence, and calls build() to create the final product. The builder holds temporary construction state. The product constructor can remain private so callers cannot bypass the builder's validation rules. In the supplied guide, CPU and RAM are required, while Bluetooth is optional.",
                code: {
                    filename: "Client construction flow",
                    language: "java",
                    source: "Computer officePc = Computer.builder()\n    .cpu(\"Intel i5\")\n    .ram(\"16 GB\")\n    .bluetooth(true)\n    .build();",
                },
                callout: {
                    title: "Construction sequence",
                    content:
                        "Start with builder(), configure the required and optional values, call build(), then use the completed object. The Builder manages assembly details; the client expresses the desired configuration.",
                    tone: "info",
                },
            },
            {
                heading: "3. Participants and responsibilities",
                content:
                    "The Product is the completed object. The Builder stores construction values and exposes fluent methods. Each configuration method updates one value and returns this so calls can be chained. The build() method validates the accumulated configuration and invokes the product's private constructor. In some Builder implementations a separate Director coordinates a fixed construction recipe; the guide's example does not require a Director because the client controls the sequence directly.",
            },
            {
                heading: "4. Java implementation: builder and immutable product",
                content:
                    "The Computer fields are final and are copied from the builder in a private constructor. The nested Builder stores mutable temporary values while the client configures the object. This lets the completed Computer remain immutable after construction. The example below follows the structure shown in the supplied guide while using ordinary Java syntax.",
                code: {
                    filename: "Computer.java",
                    language: "java",
                    source: "public final class Computer {\n    private final String cpu;\n    private final String ram;\n    private final boolean bluetooth;\n\n    private Computer(Builder builder) {\n        this.cpu = builder.cpu;\n        this.ram = builder.ram;\n        this.bluetooth = builder.bluetooth;\n    }\n\n    public static Builder builder() {\n        return new Builder();\n    }\n\n    public static class Builder {\n        private String cpu;\n        private String ram;\n        private boolean bluetooth;\n\n        public Builder cpu(String cpu) {\n            this.cpu = cpu;\n            return this;\n        }\n\n        public Builder ram(String ram) {\n            this.ram = ram;\n            return this;\n        }\n\n        public Builder bluetooth(boolean bluetooth) {\n            this.bluetooth = bluetooth;\n            return this;\n        }\n\n        public Computer build() {\n            if (cpu == null || cpu.isBlank() || ram == null || ram.isBlank()) {\n                throw new IllegalStateException(\"CPU and RAM are required\");\n            }\n            return new Computer(this);\n        }\n    }\n}",
                    explanation:
                        "Validation belongs at the construction boundary so an invalid Computer cannot be produced through the public builder API. Additional rules may validate supported CPU or RAM values.",
                },
            },
            {
                heading: "5. Validate required and interdependent fields",
                content:
                    "The build() method is the natural place to verify that required values exist and that combined settings are valid. The supplied guide checks CPU and RAM before returning a Computer. A more complex report or configuration object may have required fields, mutually dependent optional values, ranges or format rules. For stronger compile-time guarantees, a staged builder can make required steps mandatory in the type system; runtime validation is still necessary for rules that depend on actual values.",
            },
            {
                heading: "6. Benefits and trade-offs",
                content:
                    "Builder calls are readable, optional settings are explicit, telescoping constructors are avoided and the final product can be immutable. The trade-off is additional code and another type to maintain. For a simple object with two obvious fields, a normal constructor or record may be clearer. Builder is valuable when construction has meaningful complexity; it should not be introduced automatically for every class.",
                bullets: [
                    "Benefits: readable fluent calls, clear optional settings, immutable product support and centralised validation.",
                    "Trade-offs: more code, additional maintenance, and possible overengineering for simple objects.",
                ],
            },
            {
                heading: "7. Builder versus other creational patterns",
                content:
                    "Builder answers 'How do I assemble one complex object?' Factory Method answers 'Which concrete product should be created?' Abstract Factory answers 'Which family of compatible products is needed?' Singleton answers 'How is access to one shared instance controlled?' These patterns address different object-creation concerns and should not be substituted for one another merely because all involve construction or object access.",
            },
            {
                heading: "8. Practical selection and Java API note",
                content:
                    "Builder is a good fit for computers, reports, requests and configuration objects with many optional or interdependent settings. The supplied guide also notes that StringBuilder incrementally builds a mutable character sequence, but it is not itself the classic GoF Builder pattern example. The name alone does not make a class an instance of the design pattern.",
            },
            {
                heading: "9. Interview exercise: prevent invalid reports",
                content:
                    "The supplied guide ends with an exercise: design a Report with 12 optional fields and 3 required fields so invalid configurations cannot be built. A reasonable approach is to make required values part of the builder's mandatory construction path, provide descriptive methods for optional settings, and validate cross-field constraints in build(). If compile-time enforcement is important, use staged builder interfaces to prevent build() from being called until all required steps have been completed. Explain the trade-off: staged builders improve compile-time guarantees but add type and API complexity.",
                callout: {
                    title: "Source material",
                    content:
                        "The attached Builder Pattern PDF covers the problem, definition, construction flow, Java implementation, validation, trade-offs, comparison with Factory Method / Abstract Factory / Singleton, selection guidance and an interview exercise across pages 1–10.",
                    tone: "success",
                },
            },
        ],
        keyTakeaways: [
            "Builder separates step-by-step configuration from the completed object.",
            "Use named methods instead of long positional constructor argument lists.",
            "Validate required and interdependent fields in build() before creating the product.",
            "Prefer Builder when construction complexity justifies its additional code.",
        ],
        references: [
            { label: "Builder Pattern — supplied 10-page guide", url: "/resources/builder-pattern-guide.pdf" },
        ],
    },
    {
        slug: "adapter-pattern",
        title: "Adapter Pattern",
        category: "Design Patterns",
        description:
            "Make incompatible interfaces work together by translating the interface expected by the client into calls understood by an existing component.",
        difficulty: "Intermediate",
        readTime: "16 min",
        featured: true,
        tags: ["Structural", "Java", "Composition", "Integration"],
        overview:
            "The Adapter pattern converts the interface of an existing class into an interface the client expects. It acts as a bridge between incompatible interfaces without requiring the client or the existing library to be rewritten. It is commonly useful when integrating third-party libraries, legacy components or multiple providers that expose different method names and parameter conventions.",
        illustration: {
            src: "/images/concepts/patterns/adapter-pattern.png",
            alt: "Adapter Pattern infographic showing a client, target interface, adapter and existing media player library",
            caption: "Adapter example from the supplied infographic: a client-facing MediaPlayer interface is translated into calls to an AdvancedMediaPlayer library.",
        },
        sections: [
            {
                heading: "1. The problem: the client and an existing library disagree",
                content:
                    "Imagine a media player client expects play(type, fileName), but an existing advanced library exposes loadFile(fileName) and listen(). The client cannot call the library through its expected contract. Modifying the library may be impossible because it is third-party code, shared legacy code or outside the team's ownership. Duplicating special-case handling throughout the client spreads integration knowledge across the application.",
            },
            {
                heading: "2. The adapter translates the target contract",
                content:
                    "The Target is the interface the client understands. The Adaptee is the existing component with an incompatible interface. The Adapter implements the Target and delegates to the Adaptee, translating method calls and parameters as needed. The Client depends on the Target rather than the concrete Adaptee. In the supplied media-player example, AdvancedMediaPlayerAdapter maps MP4 or VLC playback requests to the corresponding library methods.",
                code: {
                    filename: "Target and adapter",
                    language: "java",
                    source: "interface MediaPlayer {\n    void play(String type, String fileName);\n}\n\ninterface AdvancedMediaPlayer {\n    void loadFile(String fileName);\n    void listen();\n}\n\nfinal class AdvancedMediaPlayerAdapter implements MediaPlayer {\n    private final AdvancedMediaPlayer player;\n\n    AdvancedMediaPlayerAdapter(AdvancedMediaPlayer player) {\n        this.player = player;\n    }\n\n    public void play(String type, String fileName) {\n        if (\"mp4\".equalsIgnoreCase(type)) {\n            player.loadFile(fileName);\n            player.listen();\n        }\n    }\n}",
                },
            },
            {
                heading: "3. Participants and responsibilities",
                content:
                    "The Target defines the contract expected by the client. The Adaptee contains the existing behaviour. The Adapter implements the Target and holds or receives an Adaptee reference. The Client uses the Target contract and does not need to know which provider-specific implementation sits behind the adapter. This structure keeps interface translation at the integration boundary.",
            },
            {
                heading: "4. Object adapter and class adapter",
                content:
                    "An object adapter uses composition: it stores a reference to the adaptee and delegates calls. This is flexible and works even when the adaptee cannot be subclassed. A class adapter uses inheritance to adapt a concrete class, where the language and inheritance model allow it. The supplied infographic demonstrates the object-adapter approach. Composition is usually the more flexible choice in Java application code.",
            },
            {
                heading: "5. When to use Adapter",
                content:
                    "Use Adapter when an existing class or external API provides the right capability through the wrong interface, when integrating unrelated or legacy systems, or when several providers need to satisfy one application contract. Avoid an adapter that merely renames a method without providing useful decoupling, or one that silently discards important provider errors. Translation should preserve relevant semantics, exceptions and lifecycle requirements.",
            },
        ],
        keyTakeaways: [
            "Adapter translates an existing interface into the contract expected by the client.",
            "The client depends on the Target abstraction rather than the Adaptee.",
            "Composition-based object adapters are flexible and avoid tight inheritance coupling.",
            "Adapters belong at integration boundaries and should preserve meaningful behaviour and errors.",
        ],
    },
    {
        slug: "bridge-pattern",
        title: "Bridge Pattern",
        category: "Design Patterns",
        description:
            "Decouple an abstraction from its implementation so both hierarchies can vary independently without a combinatorial explosion of subclasses.",
        difficulty: "Advanced",
        readTime: "17 min",
        featured: true,
        tags: ["Structural", "Java", "Composition", "Extensibility"],
        overview:
            "The Bridge pattern separates an abstraction from its implementation and connects them through composition. It is useful when two independent dimensions of variation would otherwise create a large inheritance hierarchy. The supplied infographic uses shapes and rendering technologies: Circle and Rectangle vary as abstractions, while OpenGLRenderer and DirectXRenderer vary as implementors. Each shape can use either renderer without requiring a dedicated subclass for every combination.",
        illustration: {
            src: "/images/concepts/patterns/bridge-pattern.png",
            alt: "Bridge Pattern infographic showing Shape abstraction connected to Renderer implementor with Circle, Rectangle, OpenGL and DirectX variants",
            caption: "The supplied Bridge diagram separates the shape hierarchy from the renderer hierarchy through a has-a reference.",
        },
        sections: [
            {
                heading: "1. The problem: subclass combinations grow quickly",
                content:
                    "Suppose an application supports multiple shapes and multiple rendering technologies. If each shape subclass is tied directly to one renderer, adding a new shape or renderer requires more combination classes. With m shapes and n renderers, the number of combinations can approach m × n. The result is a rigid hierarchy where changes in one dimension force changes in another.",
                callout: {
                    title: "Combinatorial growth",
                    content:
                        "Circle + OpenGL, Circle + DirectX, Rectangle + OpenGL and Rectangle + DirectX become separate classes when the two dimensions are tightly coupled.",
                    tone: "warning",
                },
            },
            {
                heading: "2. Separate abstraction from implementor",
                content:
                    "The Abstraction defines the high-level operations and holds a reference to an Implementor. Refined Abstractions extend the high-level concept, while Concrete Implementors provide the low-level implementation. In the example, Shape has a Renderer, Circle and Rectangle are refined abstractions, and OpenGLRenderer and DirectXRenderer are concrete implementors. Both hierarchies can be extended independently.",
                code: {
                    filename: "Bridge structure",
                    language: "java",
                    source: "interface Renderer {\n    void render(String shape);\n}\n\nabstract class Shape {\n    protected final Renderer renderer;\n\n    protected Shape(Renderer renderer) {\n        this.renderer = renderer;\n    }\n\n    public abstract void draw();\n}\n\nfinal class Circle extends Shape {\n    Circle(Renderer renderer) { super(renderer); }\n\n    public void draw() {\n        renderer.render(\"Circle\");\n    }\n}",
                },
            },
            {
                heading: "3. Why composition is the bridge",
                content:
                    "The abstraction holds an implementor reference rather than inheriting a concrete renderer. The client creates a shape with the desired renderer and invokes the abstraction's operation. This is a has-a relationship. The shape decides the high-level operation; the renderer supplies the platform-specific mechanism. The Bridge pattern is therefore more than using an interface: it is deliberately separating two independently varying dimensions.",
            },
            {
                heading: "4. Extend both sides independently",
                content:
                    "A new Triangle abstraction can use an existing renderer without creating TriangleOpenGLRenderer and TriangleDirectXRenderer classes. Likewise, a new VulkanRenderer can work with existing shapes. This reduces the number of combination classes and keeps each hierarchy focused on one axis of change. The cost is an additional abstraction and indirection, so Bridge is most valuable when both dimensions really do vary independently.",
            },
            {
                heading: "5. When to use Bridge",
                content:
                    "Use Bridge when an abstraction and its implementation should be independently extensible, when a hierarchy is producing many combination subclasses, or when platform-specific implementations need to sit behind a stable domain-facing API. It can be useful in rendering, database drivers, device control and cross-platform UI layers. Do not introduce it merely to avoid one or two subclasses if the dimensions are unlikely to change independently.",
            },
        ],
        keyTakeaways: [
            "Bridge separates two dimensions of variation into independent hierarchies.",
            "The abstraction contains a reference to an implementor through composition.",
            "New abstractions and implementations can be added independently.",
            "Use it when inheritance combinations are becoming difficult to maintain.",
        ],
    },
    {
        slug: "composite-pattern",
        title: "Composite Pattern",
        category: "Design Patterns",
        description:
            "Represent part-whole hierarchies as trees and let clients treat individual objects and groups through one common interface.",
        difficulty: "Intermediate",
        readTime: "15 min",
        featured: true,
        tags: ["Structural", "Java", "Tree Structure", "Composition"],
        overview:
            "The Composite pattern composes objects into tree structures to represent part-whole hierarchies. It lets clients treat individual objects and groups uniformly through a common Component interface. The supplied infographic uses a file system: File is a leaf, Folder is a composite that stores child FileSystem elements, and the client calls showDetails() without needing separate top-level logic for files and folders.",
        illustration: {
            src: "/images/concepts/patterns/composite-pattern.png",
            alt: "Composite Pattern infographic showing FileSystem component, File leaf and Folder composite in a tree",
            caption: "The supplied file-system example models individual files and folders through a shared FileSystem interface.",
        },
        sections: [
            {
                heading: "1. The problem: clients handle leaves and groups differently",
                content:
                    "A client may need to process one file or a folder containing many files. Without a common abstraction, the client repeatedly checks whether an object is a file or folder and implements different behaviour for each. As nested folders are introduced, this conditional logic can become recursive and spread throughout the application. The Composite pattern moves the tree structure and recursive delegation into the composite objects.",
            },
            {
                heading: "2. Participants: Component, Leaf and Composite",
                content:
                    "The Component declares the common operation. A Leaf represents an individual object and has no children. A Composite stores child Components and delegates the operation to them, often recursively. The Client works with the Component interface. In the supplied example, FileSystem is the Component, File is the Leaf and Folder is the Composite.",
                code: {
                    filename: "FileSystem component and Folder composite",
                    language: "java",
                    source: "interface FileSystem {\n    void showDetails();\n}\n\nfinal class File implements FileSystem {\n    private final String name;\n\n    File(String name) { this.name = name; }\n\n    public void showDetails() {\n        System.out.println(\"File: \" + name);\n    }\n}\n\nfinal class Folder implements FileSystem {\n    private final String name;\n    private final List<FileSystem> children = new ArrayList<>();\n\n    Folder(String name) { this.name = name; }\n\n    void add(FileSystem child) { children.add(child); }\n\n    public void showDetails() {\n        System.out.println(\"Folder: \" + name);\n        children.forEach(FileSystem::showDetails);\n    }\n}",
                },
            },
            {
                heading: "3. Uniform client handling",
                content:
                    "The client can store a File and a Folder in a collection of FileSystem objects and call showDetails() on each. It does not need a separate traversal algorithm for every concrete type. When a folder receives the operation, it forwards the call to each child. If a child is another folder, that folder repeats the same process, naturally traversing the hierarchy.",
            },
            {
                heading: "4. Safety and API design choices",
                content:
                    "A Composite implementation must decide whether child-management methods such as add() belong on the common Component interface or only on Composite. Putting them on Component makes uniform use easier but gives leaves operations they cannot meaningfully support. Keeping them only on Composite preserves a smaller leaf contract but may require the client to know when it has a composite. The appropriate choice depends on whether transparency or type safety is more important to the API.",
            },
            {
                heading: "5. Real-world uses and trade-offs",
                content:
                    "File systems, organisation charts, UI component trees, menu structures and expression trees are natural hierarchical examples. Composite supports recursive structures and uniform client handling, and new leaf types can often be added without changing the client. The trade-off is that a broad Component interface may be difficult to design, and unrestricted child operations can permit invalid tree structures unless constraints are enforced.",
            },
        ],
        keyTakeaways: [
            "Composite represents part-whole hierarchies as trees.",
            "Leaf and Composite share a Component interface.",
            "Composite delegates operations recursively to its children.",
            "Choose deliberately between a transparent Component API and a type-safe child-management API.",
        ],
    },
    {
        slug: "decorator-pattern",
        title: "Decorator Pattern",
        category: "Design Patterns",
        description:
            "Attach responsibilities to an individual object dynamically by wrapping it with objects that implement the same interface.",
        difficulty: "Intermediate",
        readTime: "17 min",
        featured: true,
        tags: ["Structural", "Java", "Composition", "Open/Closed Principle"],
        overview:
            "The Decorator pattern adds behaviour to an object at runtime without changing its class. A decorator implements the same interface as the wrapped component, holds a reference to it, and delegates while adding behaviour before, after or around the delegated call. Multiple decorators can be composed. This provides a flexible alternative to creating a subclass for every possible feature combination.",
        illustration: {
            src: "/images/concepts/patterns/decorator-pattern.png",
            alt: "Decorator Pattern infographic showing Coffee wrapped by MilkDecorator, SugarDecorator and WhippedCreamDecorator",
            caption: "The supplied coffee example layers optional responsibilities around the same Coffee interface.",
        },
        sections: [
            {
                heading: "1. The problem: subclass combinations multiply",
                content:
                    "Suppose a Coffee class can be extended with milk, sugar and whipped cream. If each combination becomes a separate subclass, the number of classes grows quickly: MilkCoffee, SugarCoffee, MilkSugarCoffee and WhippedCreamCoffee. Adding new features or changing their combinations becomes difficult. Applying every feature to every instance is also too broad when only some objects need the extra behaviour.",
            },
            {
                heading: "2. Wrap the component with decorators",
                content:
                    "The Component defines the shared interface. The Concrete Component provides the base behaviour. The abstract Decorator holds a Component reference and implements the same interface. Concrete Decorators add specific responsibilities and delegate to the wrapped component. The client builds the desired combination by wrapping one object with one or more decorators.",
                code: {
                    filename: "Coffee decorator structure",
                    language: "java",
                    source: "interface Coffee {\n    String getDescription();\n    double getCost();\n}\n\nfinal class SimpleCoffee implements Coffee {\n    public String getDescription() { return \"Coffee\"; }\n    public double getCost() { return 50.0; }\n}\n\nabstract class CoffeeDecorator implements Coffee {\n    protected final Coffee coffee;\n    protected CoffeeDecorator(Coffee coffee) { this.coffee = coffee; }\n}\n\nfinal class MilkDecorator extends CoffeeDecorator {\n    MilkDecorator(Coffee coffee) { super(coffee); }\n    public String getDescription() { return coffee.getDescription() + \", Milk\"; }\n    public double getCost() { return coffee.getCost() + 10.0; }\n}",
                },
            },
            {
                heading: "3. Decorator composition is runtime composition",
                content:
                    "The client can start with SimpleCoffee, wrap it with MilkDecorator, then wrap that result with SugarDecorator. Each decorator still implements Coffee, so the next wrapper accepts it without knowing the concrete wrapper beneath it. The order of wrappers can matter if decorators transform data or surround operations, so composition order should be intentional and documented.",
                code: {
                    filename: "Client composition",
                    language: "java",
                    source: "Coffee coffee = new SimpleCoffee();\ncoffee = new MilkDecorator(coffee);\ncoffee = new SugarDecorator(coffee);\n\nSystem.out.println(coffee.getDescription());\nSystem.out.println(coffee.getCost());",
                },
            },
            {
                heading: "4. Decorator and the Open/Closed Principle",
                content:
                    "Decorator allows new responsibilities to be added without modifying the existing concrete component. It is therefore a practical way to extend behaviour through composition. Java I/O streams use this style: buffered, data-conversion and other stream wrappers add behaviour around another stream. Frameworks also use decorator-like wrappers for transactions, caching or cross-cutting concerns, although each framework abstraction has its own details.",
            },
            {
                heading: "5. Advantages and drawbacks",
                content:
                    "Decorator gives fine-grained optional behaviour, avoids a large subclass matrix and allows features to be added or removed at runtime. Too many nested wrappers can make object identity and execution order difficult to understand. Debugging can require stepping through several layers. It is best when responsibilities are independent and composable, not when every feature requires complex coordination with every other feature.",
            },
        ],
        keyTakeaways: [
            "A decorator implements the same interface as the component it wraps.",
            "Responsibilities can be composed at runtime instead of encoded in subclass combinations.",
            "Wrapper order can affect behaviour and should be deliberate.",
            "Too many nested decorators can increase debugging and comprehension cost.",
        ],
    },
    {
        slug: "facade-pattern",
        title: "Facade Pattern",
        category: "Design Patterns",
        description:
            "Provide a unified, higher-level interface to a complex subsystem while keeping subsystem coordination behind a simpler entry point.",
        difficulty: "Beginner",
        readTime: "14 min",
        featured: true,
        tags: ["Structural", "Java", "Encapsulation", "Subsystems"],
        overview:
            "The Facade pattern provides a unified, higher-level interface to a set of interfaces in a subsystem. It makes a complex subsystem easier to use by hiding internal coordination from clients. A facade does not need to add new functionality; it offers a simpler way to invoke existing subsystem capabilities. The supplied infographic demonstrates a HomeTheaterFacade coordinating a video player, audio system and projector.",
        illustration: {
            src: "/images/concepts/patterns/facade-pattern.png",
            alt: "Facade Pattern infographic showing a HomeTheaterFacade coordinating video player, audio system and projector",
            caption: "The supplied home-theatre example gives the client one playMovie() operation while the facade coordinates several subsystem classes.",
        },
        sections: [
            {
                heading: "1. The problem: a client coordinates too many subsystem objects",
                content:
                    "A client that wants to play a movie may need to turn on a projector, select an input, configure audio volume, set a video source and start playback. Each subsystem has its own API and ordering requirements. If every client repeats that sequence, clients become coupled to internal subsystem details and changes must be repeated across call sites.",
            },
            {
                heading: "2. Give clients a higher-level operation",
                content:
                    "A HomeTheaterFacade can expose playMovie(movie) and endMovie() operations. Internally it calls the projector, audio system and video player in the required order. The client interacts with the facade rather than coordinating every subsystem directly. The subsystem objects still exist and can remain accessible for advanced use cases where clients genuinely need lower-level control.",
                code: {
                    filename: "Facade coordination example",
                    language: "java",
                    source: "final class HomeTheaterFacade {\n    private final VideoPlayer video;\n    private final AudioSystem audio;\n    private final Projector projector;\n\n    HomeTheaterFacade(VideoPlayer video, AudioSystem audio, Projector projector) {\n        this.video = video;\n        this.audio = audio;\n        this.projector = projector;\n    }\n\n    void playMovie(String movie) {\n        projector.on();\n        projector.setInput(\"HDMI\");\n        audio.setVolume(50);\n        video.setVideo(movie);\n        video.play();\n    }\n}",
                },
            },
            {
                heading: "3. Participants and responsibilities",
                content:
                    "The Facade knows how to coordinate the subsystem classes. Subsystem classes implement the underlying operations and generally do not need to know about the facade. The Client uses the simplified entry point for common workflows. This dependency direction helps keep subsystem logic independent from the facade and prevents the facade from becoming a replacement for the subsystem itself.",
            },
            {
                heading: "4. Facade does not mean blocking direct access",
                content:
                    "A facade simplifies the common path; it does not necessarily forbid clients from using subsystem classes directly. Some systems intentionally expose both a high-level API and lower-level APIs for advanced operations. The facade should avoid accumulating unrelated business rules or turning into a giant service object. Its responsibility is coordination and a simplified interface for a related subsystem.",
            },
            {
                heading: "5. When to use Facade",
                content:
                    "Use Facade when a subsystem is complex, several classes must be called in a particular sequence, or a client should depend on a simpler integration boundary. It can simplify application services around payment providers, media systems, document conversion or legacy libraries. It is less useful when the underlying API is already simple or when a facade would only forward every method without reducing coupling or complexity.",
            },
        ],
        keyTakeaways: [
            "Facade provides one higher-level interface to a set of subsystem operations.",
            "It simplifies client usage without needing to add new subsystem functionality.",
            "Subsystems should remain independent of the facade.",
            "Keep the facade cohesive and avoid turning it into an all-purpose service.",
        ],
    },
    {
        slug: "flyweight-pattern",
        title: "Flyweight Pattern",
        category: "Design Patterns",
        description:
            "Reduce memory usage by sharing reusable intrinsic state across many fine-grained objects and passing context-specific extrinsic state when operations are performed.",
        difficulty: "Advanced",
        readTime: "17 min",
        featured: true,
        tags: ["Structural", "Java", "Memory", "Object Sharing"],
        overview:
            "The Flyweight pattern uses sharing to support large numbers of fine-grained objects efficiently. It separates intrinsic state, which is common and shareable, from extrinsic state, which varies by use context. The supplied infographic uses document characters: the symbol and font can be shared, while each occurrence receives its own x and y position. A factory manages the shared flyweights so repeated requests can reuse the same object.",
        illustration: {
            src: "/images/concepts/patterns/flyweight-pattern.png",
            alt: "Flyweight Pattern infographic showing shared character flyweights and extrinsic coordinates supplied by a document client",
            caption: "The supplied character example shares immutable symbol and font data while passing each character's position as extrinsic state.",
        },
        sections: [
            {
                heading: "1. The problem: too many similar objects consume memory",
                content:
                    "An application may create a large number of similar objects, such as characters in a document, map markers, particles or repeated UI glyphs. If every occurrence stores identical data independently, memory is used for many duplicate copies. The Flyweight pattern looks for state that can be shared safely and separates it from the data that changes for each occurrence.",
            },
            {
                heading: "2. Intrinsic state and extrinsic state",
                content:
                    "Intrinsic state is stable, context-independent information that can be shared. In the character example, the symbol and font are intrinsic. Extrinsic state depends on a particular occurrence or context. A character's x and y position are extrinsic because the same letter can appear at many locations. The client supplies extrinsic state when it asks the flyweight to perform an operation.",
            },
            {
                heading: "3. Participants and responsibilities",
                content:
                    "The Flyweight interface defines the operation that receives extrinsic state. A Concrete Flyweight stores intrinsic state. A Flyweight Factory creates or retrieves shared objects from a cache. The Client maintains context-specific state and requests flyweights from the factory. An unshared concrete flyweight can be used for cases where sharing is not applicable, but the supplied example focuses on shared characters.",
            },
            {
                heading: "4. Factory-managed sharing",
                content:
                    "The factory uses a stable key made from the intrinsic attributes, such as character symbol and font. When a caller requests a key already in the cache, the existing flyweight is returned. Otherwise the factory creates it and stores it for later reuse. The factory centralises sharing so clients do not accidentally construct duplicates. If the cache is accessed concurrently, its implementation must be thread-safe.",
                code: {
                    filename: "Character flyweight and factory sketch",
                    language: "java",
                    source: "interface Glyph {\n    void draw(int x, int y); // extrinsic state\n}\n\nfinal class CharacterGlyph implements Glyph {\n    private final char symbol;\n    private final String font; // intrinsic state\n\n    CharacterGlyph(char symbol, String font) {\n        this.symbol = symbol;\n        this.font = font;\n    }\n\n    public void draw(int x, int y) {\n        System.out.printf(\"%c [%s] at (%d,%d)%n\", symbol, font, x, y);\n    }\n}\n\nfinal class GlyphFactory {\n    private final Map<String, Glyph> cache = new HashMap<>();\n\n    Glyph get(char symbol, String font) {\n        String key = symbol + \"|\" + font;\n        return cache.computeIfAbsent(key,\n            ignored -> new CharacterGlyph(symbol, font));\n    }\n}",
                },
            },
            {
                heading: "5. How the document client uses a flyweight",
                content:
                    "The document asks the factory for a glyph using the symbol and font. It then calls draw(x, y) for each occurrence. A document may contain many occurrences but only a small number of unique symbol-and-font combinations. The number of shared objects can therefore be much smaller than the number of positions in the document. The client must retain the per-occurrence coordinates because those values are not part of the shared flyweight.",
            },
            {
                heading: "6. Benefits, drawbacks and suitable workloads",
                content:
                    "Flyweight can reduce object count and memory consumption when many objects share substantial intrinsic state. It centralises shared data and can improve memory efficiency. The cost is more complex state management: developers must separate intrinsic from extrinsic data correctly, ensure shared state is immutable or safely accessed, and manage the factory cache. It is not useful when object counts are small or when little state can actually be shared.",
            },
        ],
        keyTakeaways: [
            "Share intrinsic state and pass extrinsic state at the point of use.",
            "A factory manages reuse so clients do not create duplicate flyweights.",
            "Shared state should be immutable or protected against unsafe mutation.",
            "Use Flyweight when memory pressure comes from many similar fine-grained objects.",
        ],
    },
    {
        slug: "proxy-pattern",
        title: "Proxy Pattern",
        category: "Design Patterns",
        description:
            "Place a surrogate in front of a real object to control access and add behaviour such as security checks, lazy initialisation, caching or remote communication.",
        difficulty: "Intermediate",
        readTime: "17 min",
        featured: true,
        tags: ["Structural", "Java", "Access Control", "Lazy Loading"],
        overview:
            "The Proxy pattern provides a surrogate or placeholder for another object to control access to it. The proxy and real subject implement the same interface, so the client can use either through the same contract. The proxy decides whether and when to delegate to the real subject and can add behaviour before or after delegation, such as access control, lazy loading, caching, logging or remote communication.",
        illustration: {
            src: "/images/concepts/patterns/proxy-pattern.png",
            alt: "Proxy Pattern infographic showing Client, Proxy and Real Subject with access control and lazy loading",
            caption: "The supplied example places a ServiceProxy between the client and RealService to check access before delegation.",
        },
        sections: [
            {
                heading: "1. The problem: direct access is not always desirable",
                content:
                    "A client may want to use an object but require controlled access. The real object may be expensive to create, remote, sensitive or costly to call. Direct construction and access can make every client responsible for security checks, caching or resource-management rules. The Proxy pattern moves those concerns into a substitute that preserves the same interface as the real object.",
            },
            {
                heading: "2. Participants and their collaboration",
                content:
                    "The Subject interface defines the common operation. The Real Subject performs the actual work. The Proxy implements the same Subject interface and holds a reference to the Real Subject. The Client uses the Subject abstraction, so it can interact with the proxy without depending on a concrete proxy or real implementation. The proxy controls whether to delegate and what additional behaviour should occur.",
                code: {
                    filename: "Protection proxy example",
                    language: "java",
                    source: "interface Service {\n    void request();\n}\n\nfinal class RealService implements Service {\n    public void request() {\n        System.out.println(\"Performing real work...\");\n    }\n}\n\nfinal class ServiceProxy implements Service {\n    private final Service real = new RealService();\n    private final boolean hasAccess;\n\n    ServiceProxy(boolean hasAccess) {\n        this.hasAccess = hasAccess;\n    }\n\n    public void request() {\n        if (!hasAccess) {\n            throw new SecurityException(\"Access denied\");\n        }\n        real.request();\n    }\n}",
                },
            },
            {
                heading: "3. Common proxy types",
                content:
                    "A virtual proxy delays creation of an expensive object until it is needed. A protection proxy checks permissions before allowing an operation. A remote proxy represents an object in another process or machine and handles communication. A cache proxy returns cached results when valid. A copy-on-write proxy delays copying until a modification occurs. A synchronisation proxy coordinates concurrent access to a shared object. These are variations of the same substitution-and-delegation structure; their internal policies differ.",
            },
            {
                heading: "4. Proxy versus Decorator versus Adapter",
                content:
                    "Proxy preserves the same interface to control access to the underlying object. Decorator also preserves the interface, but its main intent is to add responsibilities that can be composed around an object. Adapter changes an interface so an incompatible component can be used by a client. These patterns can look structurally similar because all may use composition and delegation, but their design intent is different. Identify the problem being solved before choosing the pattern name.",
            },
            {
                heading: "5. When to use Proxy and what it does not do",
                content:
                    "Use Proxy when access to an object must be controlled, object creation should be delayed, results can be safely cached, remote access must be represented locally, or cross-cutting access behaviour should be centralised. Proxy does not automatically add new business functionality to the real subject; it adds an access layer. Be careful that caching rules, permission checks and remote error handling do not change the semantics expected by clients.",
            },
        ],
        keyTakeaways: [
            "Proxy implements the same interface as the real subject and controls delegation.",
            "Common uses include protection, virtual/lazy, remote, cache and synchronisation proxies.",
            "Proxy controls access; Decorator adds responsibilities; Adapter changes an interface.",
            "The proxy must preserve the contract and error semantics expected by the client.",
        ],
    },
];

export function getConceptBySlug(slug: string): Concept | undefined {
    return concepts.find((concept) => concept.slug === slug);
}

export const conceptCategories = [...new Set(concepts.map((item) => item.category))];
