# Engineering Atlas

Engineering Atlas is a developer-focused knowledge platform for
exploring software engineering concepts, technical topics, projects, and
learning roadmaps through a structured web interface.

The application is built with **Next.js, TypeScript, and Tailwind CSS**
and is exported as a static website for deployment.

**Live website:** https://engineering-atlas.sarweshwaranrs.in

## What the application contains

-   **Home** --- landing page and entry point to the platform.
-   **About** --- information about Engineering Atlas and its purpose.
-   **Concepts** --- a browsable collection of software engineering
    concepts.
-   **Concept detail pages** --- individual pages for a selected
    concept.
-   **Projects** --- a collection of practical project ideas and
    implementations.
-   **Project detail pages** --- individual project information pages.
-   **Roadmaps** --- structured learning paths.
-   **Roadmap detail pages** --- individual roadmap content.
-   **Search** --- an interface for finding available content.
-   **Contact** --- a contact page and its associated interface.

## Application routes

The application uses the Next.js App Router.

  Route                 Purpose
  --------------------- -------------------------
  `/`                   Home
  `/about/`             About Engineering Atlas
  `/concepts/`          Concepts index
  `/concepts/[slug]/`   Concept detail
  `/projects/`          Projects index
  `/projects/[slug]/`   Project detail
  `/roadmaps/`          Roadmaps index
  `/roadmaps/[slug]/`   Roadmap detail
  `/search/`            Search interface
  `/contact/`           Contact interface

Dynamic detail routes are generated at build time using static
parameters.

## Interface and component organization

The interface is organized around reusable page layouts and shared UI
elements. Exact component filenames may vary as the application evolves.

Typical interface areas include:

-   **Site header** --- brand identity and primary navigation.
-   **Navigation links** --- links between the main application
    sections.
-   **Page layout** --- consistent content width, spacing, and
    responsive structure.
-   **Content cards** --- summaries linking to concept, project, or
    roadmap detail pages.
-   **Detail-page content sections** --- structured presentation of an
    individual item.
-   **Search interface** --- content discovery through the search page.
-   **Contact interface** --- contact-related information and
    interaction controls.
-   **Footer** --- shared site information and navigation.

Reusable components should be kept separate from route-specific page
content so common interface changes can be made consistently.

## Technology

  -----------------------------------------------------------------------
  Technology                          Role
  ----------------------------------- -----------------------------------
  Next.js App Router                  Application framework and routing

  React                               UI rendering

  TypeScript                          Type-safe application code

  Tailwind CSS                        Styling and responsive layout

  Next.js static export               Generates deployable static files

  Google Cloud Storage                Stores the exported website

  Google Cloud global external        Serves the bucket through a global
  Application Load Balancer           frontend

  Google-managed SSL certificate      HTTPS for the custom domain

  -----------------------------------------------------------------------

## Static-site deployment model

The project uses Next.js static export (`output: "export"`). A
production build generates an `out/` directory containing static HTML,
JavaScript, CSS, and other exported assets.

The exported files are served from Google Cloud Storage through a global
external Application Load Balancer.

Because this is a static export:

-   Pages and dynamic detail routes must be generated at build time.
-   Dynamic routes use `generateStaticParams()`.
-   Runtime Next.js server features are not available from this static
    hosting setup.
-   Next.js API routes and Server Actions cannot run as part of this
    static deployment.
-   Any contact-form submission or other server-side operation needs an
    external service or separately deployed backend.
-   Search must work in the browser or use an external search service.

## Local development

### Requirements

-   Node.js (use a version supported by the project's installed Next.js
    version)
-   npm

### Install dependencies

``` bash
npm install
```

### Start the development server

``` bash
npm run dev
```

Open `http://localhost:3000`.

### Create a production build

``` bash
npm run build
```

With static export configured, the deployable website is generated in
`out/`.

## Project structure

A typical structure for this application is:

``` text
mysite/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── concepts/
│   │   │   └── [slug]/
│   │   ├── contact/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   ├── roadmaps/
│   │   │   └── [slug]/
│   │   ├── search/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
├── next.config.ts
├── package.json
└── README.md
```

This is an illustrative structure; retain the actual directory and
component names used in the repository.

## Content and contribution

When adding a new concept, project, or roadmap:

1.  Add the content using the data structure or content source already
    used by the application.
2.  Ensure the detail route can resolve the new slug.
3.  Include the slug in the relevant static parameter generation.
4.  Verify links from the corresponding index page.
5.  Run the production build and check the generated page in `out/`.

For interface changes, check the relevant page at desktop and mobile
widths.

## Deployment documentation

The Google Cloud deployment procedure is maintained separately in
[GCP_DEPLOYMENT.md](./GCP_DEPLOYMENT.md). It covers infrastructure, DNS,
SSL, build, upload, and deployment verification.
