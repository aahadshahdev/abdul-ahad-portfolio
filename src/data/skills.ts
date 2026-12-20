import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    code: "01 / UI & CLIENT",
    description:
      "Component architectures, strongly typed state, and responsive design systems across enterprise and product interfaces.",
    items: [
      { name: "Angular", context: "Enterprise SPA architecture & workflows" },
      { name: "React", context: "Modular product interfaces & SaaS apps" },
      { name: "Next.js", context: "App Router, SSR & performance-first web" },
      { name: "TypeScript", context: "Strict domain & API contract typing" },
      { name: "JavaScript", context: "Modern ES2022+ runtime & async patterns" },
      { name: "HTML5", context: "Semantic, accessible document structure" },
      { name: "CSS3", context: "Modern grid, layout & responsive styling" },
      { name: "Tailwind CSS", context: "Tokenized utility-first design systems" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    code: "02 / SERVICES",
    description:
      "Structured server applications, authentication flows, and clean RESTful service boundaries.",
    items: [
      { name: ".NET Core", context: "Enterprise backend services & APIs" },
      { name: "C#", context: "Strongly typed object-oriented backend logic" },
      { name: "Node.js", context: "Scalable JavaScript server runtimes" },
      { name: "Express.js", context: "REST services, middleware & JWT auth" },
      { name: "Strapi", context: "Headless CMS & structured content APIs" },
      { name: "REST APIs", context: "Resource modeling, validation & integration" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Persistence",
    code: "03 / DATA LAYER",
    description:
      "Relational and document data modeling for multi-tenant SaaS and business workflows.",
    items: [
      { name: "PostgreSQL", context: "Multi-tenant relational schemas & queries" },
      { name: "MongoDB", context: "Document persistence in MERN applications" },
      { name: "SQL", context: "Structured querying, joins & data integrity" },
    ],
  },
  {
    id: "tools",
    title: "Development Workflow",
    code: "04 / TOOLING",
    description:
      "Everyday engineering tools for version control, API verification, and AI-assisted delivery.",
    items: [
      { name: "Git", context: "Branching, history hygiene & collaboration" },
      { name: "GitHub", context: "Repositories, reviews & CI workflows" },
      { name: "VS Code", context: "Primary TypeScript & full-stack workspace" },
      { name: "Postman", context: "API contract testing & auth verification" },
      { name: "Google Antigravity", context: "Agentic engineering & workflow tooling" },
      { name: "Claude", context: "AI-assisted architecture, coding & review" },
    ],
  },
  {
    id: "ai",
    title: "AI & Applied Engineering",
    code: "05 / APPLIED AI",
    description:
      "Technologies I am actively learning and applying in personal projects like AgriStack—connecting LLMs, retrieval pipelines, data ingestion, and tool-calling agents to real domain workflows.",
    isExploration: true,
    items: [
      {
        name: "LLM Integration & Structured Outputs",
        context: "Schema-constrained JSON, prompt engineering & AgriStack assistant prototyping",
      },
      {
        name: "RAG & Vector Retrieval",
        context: "Chunking, embeddings, semantic search & grounded Q&A over farm data",
      },
      {
        name: "AI Agents & Tool Calling",
        context: "Multi-step tool orchestration, API invocation & operator workflows",
      },
      {
        name: "Data Ingestion & ETL Pipelines",
        context: "Transforming relational & unstructured records into AI-ready context",
      },
      {
        name: "AI Evaluation & Guardrails",
        context: "Accuracy checks, latency/cost tuning & deterministic API fallbacks",
      },
      {
        name: "Applied SaaS AI Integration",
        context: "Building domain-specific assistants & automation inside AgriStack",
      },
    ],
  },
];
