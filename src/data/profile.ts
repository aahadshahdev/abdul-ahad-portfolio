import type { ProfileInfo, SocialLink } from "@/types/portfolio";

export const profile: ProfileInfo = {
  name: "Abdul Ahad Shah",
  monogram: "AAS",
  title:
    "Software Engineer | .NET, Angular & Node.js Developer | Full-Stack Developer | AI Enthusiast",
  roles: [
    "Software Engineer",
    ".NET & Angular Developer",
    "Full-Stack Developer",
    "AI Enthusiast",
  ],
  location: "Pakistan",
  email: "ahaddev12@gmail.com",
  availabilityLabel: "Software Engineer · Pakistan",
  heroHeadline: ["I Build Digital Products.", "I Engineer Experiences."],
  heroSubheadline:
    "I'm Abdul Ahad Shah, a Software Engineer working across .NET, Angular, Node.js, and full-stack systems—actively building applied AI workflows with RAG, tool-calling agents, and structured data pipelines.",
  aboutLead:
    "Grounded in Computer Science fundamentals from UET Peshawar and focused on building reliable, well-structured software across backend APIs, large-scale data layers, modern web interfaces, and applied AI workflows.",
  aboutParagraphs: [
    "My engineering path moved from studying core software systems and algorithms during my BS in Computer Science to delivering full-stack web applications across enterprise and product environments.",
    "At TAK Devs in Islamabad, I work on enterprise-level software across Angular, .NET Core, C#, PostgreSQL, and RESTful integrations—managing high-volume datasets, structured data pipelines, and business-critical workflows.",
    "Beyond enterprise engineering, I design and build independent software products like AgriStack—powered by Node.js, multi-tenant PostgreSQL architecture, bilingual accessibility, and active AI prototyping with RAG pipelines, structured LLM outputs, and tool-calling assistants.",
  ],
  education: {
    degree: "BS Computer Science",
    institution: "University of Engineering and Technology, Peshawar",
    shortInstitution: "UET Peshawar",
    graduationYear: "2024",
    cgpa: "3.34 / 4.00",
    highlights: [
      "Core foundations in algorithms, data structures, databases, and software engineering.",
      "Applied full-stack development principles across academic and independent product builds.",
    ],
  },
  interests: {
    heading: "Applied AI & Engineering Roadmap",
    intro:
      "Alongside my enterprise engineering in .NET, Angular, Node.js, and large-scale data systems, I actively learn and ship applied AI capabilities—integrating retrieval pipelines, data ingestion, evaluation checks, and tool-calling agents into personal projects like AgriStack.",
    items: [
      {
        title: "RAG & Vector Retrieval Pipelines",
        description:
          "Learning and building document chunking, embeddings, and semantic search pipelines to power grounded domain Q&A over relational farm and financial data in AgriStack.",
        tag: "Applied in AgriStack",
      },
      {
        title: "AI Agents & Tool Calling",
        description:
          "Prototyping multi-step agent workflows that invoke backend REST APIs, enforce schema-validated JSON outputs, and assist operators with structured actions.",
        tag: "Active Prototyping",
      },
      {
        title: "Data Ingestion & ETL for AI",
        description:
          "Designing data cleaning, transformation, and context indexing flows that connect PostgreSQL operational records with LLM reasoning reliably.",
        tag: "Learning & Building",
      },
      {
        title: "Evaluation, Guardrails & Deployment",
        description:
          "Exploring prompt versioning, output evaluation harnesses, latency optimization, and deterministic fallbacks for reliable customer-facing AI features.",
        tag: "Engineering Roadmap",
      },
    ],
  },
  contact: {
    headline: ["Have an Interesting Problem?", "Let's Build Something."],
    description:
      "Open to discussing software engineering roles, full-stack product collaborations, and thoughtful technical problems.",
  },
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/aahadshahdev",
    handle: "@aahadshahdev",
    platform: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/abdul-ahad-shah-a3b100241",
    handle: "in/abdul-ahad-shah-a3b100241",
    platform: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:ahaddev12@gmail.com",
    handle: "ahaddev12@gmail.com",
    platform: "email",
  },
];
