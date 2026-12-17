import type { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "tak-devs",
    company: "TAK Devs (Private) Limited",
    location: "Islamabad",
    role: "Junior Software Engineer",
    period: "2 September 2025 — Present",
    isCurrent: true,
    summary:
      "Contributing across frontend interfaces, backend services, REST APIs, and large-scale data management on enterprise-level software projects.",
    highlights: [
      "Developing and maintaining enterprise-level web applications and end-to-end business workflows across Angular, .NET Core, and C#.",
      "Managing large-scale, high-volume datasets—designing relational schemas, query optimization, and structured data pipelines across PostgreSQL.",
      "Building and integrating scalable backend REST APIs and multi-module data workflows across .NET Core, Node.js, Express.js, React, and Strapi.",
    ],
    technologies: [
      "Angular",
      ".NET Core",
      "C#",
      "TypeScript",
      "Node.js",
      "React",
      "Express.js",
      "PostgreSQL",
      "Strapi",
      "REST APIs",
    ],
  },
  {
    id: "agsa-consultant",
    company: "AGSA Consultant",
    role: "MERN Stack Developer",
    period: "Prior Experience",
    isCurrent: false,
    summary:
      "Worked on full-stack JavaScript web applications built on the MERN ecosystem, connecting interactive React interfaces with RESTful Node.js and MongoDB backends.",
    highlights: [
      "Built responsive frontend components and client workflows in React.js and JavaScript.",
      "Developed REST API endpoints and server-side application logic using Node.js and Express.js.",
      "Integrated MongoDB schemas and persistence operations for web application features.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
    ],
  },
];
