export type NavItem = {
  label: string;
  href: string;
  index: string;
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "email";
};

export type ProfileInfo = {
  name: string;
  monogram: string;
  title: string;
  roles: string[];
  location: string;
  email: string;
  availabilityLabel: string;
  heroHeadline: [string, string];
  heroSubheadline: string;
  aboutLead: string;
  aboutParagraphs: string[];
  education: {
    degree: string;
    institution: string;
    shortInstitution: string;
    graduationYear: string;
    cgpa: string;
    highlights: string[];
  };
  interests: {
    heading: string;
    intro: string;
    items: {
      title: string;
      description: string;
      tag: string;
    }[];
  };
  contact: {
    headline: [string, string];
    description: string;
  };
};

export type ExperienceItem = {
  id: string;
  company: string;
  location?: string;
  role: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
  associatedProject?: {
    name: string;
    slug: string;
  };
  technologies: string[];
};

export type ProjectCategory =
  | "Personal SaaS Product"
  | "Professional Experience"
  | "Engineering Architecture";

export type ProjectFeatureStatus = "implemented" | "planned";

export type ProjectCapability = {
  label: string;
  detail: string;
  status: ProjectFeatureStatus;
};

export type ProjectItem = {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  summary: string;
  overview: string;
  layoutVariant: "flagship-saas" | "enterprise-blueprint" | "standard";
  architectureNotes: string[];
  capabilities: ProjectCapability[];
  technologies: {
    group: string;
    items: string[];
  }[];
  allTechnologies: string[];
  links?: {
    github?: string;
    live?: string;
  };
  contextLabel: string;
  isConfidential?: boolean;
};

export type SkillCategoryId =
  | "all"
  | "frontend"
  | "backend"
  | "databases"
  | "tools"
  | "ai";

export type SkillCategory = {
  id: Exclude<SkillCategoryId, "all">;
  title: string;
  code: string;
  description: string;
  isExploration?: boolean;
  items: {
    name: string;
    context: string;
  }[];
};
