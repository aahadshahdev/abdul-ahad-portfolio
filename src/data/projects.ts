import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "agristack",
    index: "01",
    title: "AgriStack",
    category: "Personal SaaS Product",
    tagline: "One platform. Every farm. Every animal.",
    summary:
      "A multi-tenant farm and livestock management SaaS platform built with Node.js, Express.js, React, and PostgreSQL to unify daily operations across poultry, livestock, inventory, procurement, sales, expenses, and farm financial records.",
    overview:
      "AgriStack is an independent full-stack SaaS product built to replace fragmented paper registers and disconnected spreadsheets in agricultural operations. Engineered around strict multi-tenant data isolation in PostgreSQL, a modular Node.js and Express.js backend API, and token-secured session management, it structures day-to-day shed, flock, procurement, and financial ledger workflows in both Urdu and English.",
    layoutVariant: "flagship-saas",
    contextLabel: "Personal SaaS Product · Node.js & Multi-Tenant Architecture",
    links: {
      live: "https://agri-stack.vercel.app/",
    },
    architectureNotes: [
      "Multi-tenant SaaS data architecture isolating tenant farm records across PostgreSQL schemas/rows.",
      "Stateless JWT access tokens paired with HttpOnly refresh cookies for secure session lifecycle management.",
      "Modular RESTful API built with Node.js and Express.js serving a React + TypeScript + Tailwind CSS client.",
      "Bilingual UI support (Urdu & English) designed for accessibility across diverse farm operators.",
      "Active AI assistant prototyping integrating RAG over operational/khata records, structured LLM outputs, and tool-calling API flows.",
    ],
    capabilities: [
      {
        label: "Multi-Tenant Architecture",
        detail: "Isolated tenant workspaces supporting multiple farms and operational units.",
        status: "implemented",
      },
      {
        label: "Farm, Shed & Flock Management",
        detail: "Structured tracking for poultry sheds, livestock groups, and daily operational logs.",
        status: "implemented",
      },
      {
        label: "Inventory & Procurement",
        detail: "Feed, supplies, and vendor procurement tracking linked to farm usage.",
        status: "implemented",
      },
      {
        label: "Sales, Expenses & Smart Farm Khata",
        detail: "Integrated farm financial ledgers, expense tracking, and sales records.",
        status: "implemented",
      },
      {
        label: "Operational Farm Dashboards",
        detail: "Consolidated views of active sheds, stock levels, and ledger summaries.",
        status: "implemented",
      },
      {
        label: "Urdu & English Support",
        detail: "Bilingual interface enabling practical daily adoption.",
        status: "implemented",
      },
      {
        label: "AI Farm Assistant",
        detail:
          "Active prototype integrating RAG retrieval, structured LLM outputs, and tool-calling workflows over farm operations and Smart Khata data.",
        status: "planned",
      },
      {
        label: "Agricultural Marketplace",
        detail:
          "Planned marketplace module for connecting farm procurement and supply workflows.",
        status: "planned",
      },
    ],
    technologies: [
      {
        group: "Frontend",
        items: ["React", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Backend & Data",
        items: ["Node.js", "Express.js", "PostgreSQL"],
      },
      {
        group: "Security & Architecture",
        items: ["JWT Authentication", "HttpOnly Refresh Cookies", "Multi-Tenant SaaS"],
      },
    ],
    allTechnologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "HttpOnly Cookies",
      "Multi-Tenant SaaS",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
