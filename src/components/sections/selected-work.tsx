import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { ArchitecturalButton } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { EnterpriseSystemsVisual, FarmOSVisual } from "./project-visuals";

function FarmOSShowcase({ project }: { project: ProjectItem }) {
  const implemented = project.capabilities.filter((c) => c.status === "implemented");
  const planned = project.capabilities.filter((c) => c.status === "planned");

  return (
    <article className="border border-white/[0.1] bg-surface/55 p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Interactive SaaS Architecture Visual */}
        <div className="lg:col-span-6">
          <FarmOSVisual />
        </div>

        {/* Right Editorial Details */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-amber-accent">
                {project.index} / {project.category}
              </span>
              <ArchitecturalBadge variant="amber">
                Personal SaaS Product
              </ArchitecturalBadge>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 font-mono text-xs tracking-wide text-steel-accent">
              {project.tagline}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.summary}
            </p>

            {/* Implemented Capabilities */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Implemented Capabilities
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {implemented.map((cap) => (
                  <li
                    key={cap.label}
                    className="flex items-start gap-2 text-xs leading-snug text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{cap.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Planned Capabilities */}
            {planned.length > 0 && (
              <div className="mt-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  In Development / Planned
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {planned.map((cap) => (
                    <ArchitecturalBadge key={cap.label} variant="planned">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {cap.label}
                    </ArchitecturalBadge>
                  ))}
                </div>
              </div>
            )}

            {/* Verified Implemented Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
              {project.allTechnologies.map((tech) => (
                <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ArchitecturalButton
              href={`/work/${project.slug}`}
              variant="primary"
              size="md"
            >
              <span>Inspect Architecture &amp; Case Study</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ArchitecturalButton>
          </div>
        </div>
      </div>
    </article>
  );
}

const ENTERPRISE_CAPABILITIES = [
  {
    label: "Large-Scale Data Management",
    detail:
      "Handling high-volume enterprise datasets, structured records, indexing, and reliable query pipelines.",
  },
  {
    label: "Enterprise Frontend Modules",
    detail:
      "Responsive, role-aware Angular interfaces built for complex, data-dense operational workflows.",
  },
  {
    label: "Backend APIs & Services",
    detail:
      "Consistent .NET Core and RESTful service contracts connecting client views with core business logic.",
  },
  {
    label: "End-to-End System Integration",
    detail:
      "Full-stack delivery spanning database modeling, data validation, and production team workflows.",
  },
];

const ENTERPRISE_TECHNOLOGIES = [
  "Angular",
  ".NET Core",
  "C#",
  "TypeScript",
  "PostgreSQL",
  "Big Data & ETL",
  "REST APIs",
];

function EnterpriseSystemsCard() {
  return (
    <article className="border border-white/[0.1] bg-surface/40 p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Details */}
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-amber-accent">
                02 / Professional Experience
              </span>
              <ArchitecturalBadge variant="steel">
                TAK Devs · Enterprise
              </ArchitecturalBadge>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Enterprise Systems &amp; Big Data
            </h3>
            <p className="mt-1.5 font-mono text-xs tracking-wide text-ink-muted">
              Large-scale data management, API architecture, and enterprise web workflows.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Enterprise-level software engineering delivered at TAK Devs (Private)
              Limited—focused on managing high-volume datasets, structured data
              pipelines, scalable backend REST APIs, and complex multi-module
              business workflows.
            </p>

            <ul className="mt-6 space-y-2.5">
              {ENTERPRISE_CAPABILITIES.map((cap) => (
                <li
                  key={cap.label}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 bg-steel-accent"
                  />
                  <span>
                    <strong className="font-medium text-ink">{cap.label}:</strong>{" "}
                    {cap.detail}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
              {ENTERPRISE_TECHNOLOGIES.map((tech) => (
                <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
              ))}
            </div>
          </div>
        </div>

        {/* Right Enterprise Blueprint Visual */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <EnterpriseSystemsVisual />
        </div>
      </div>
    </article>
  );
}

function StandardProjectShowcase({ project }: { project: ProjectItem }) {
  return (
    <article className="flex flex-col justify-between border border-white/[0.1] bg-surface/55 p-6 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-amber-accent">
            {project.index} / {project.category}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.allTechnologies.map((tech) => (
            <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-5">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-accent hover:underline"
        >
          View Case Study <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {project.links?.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-ink"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.links?.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-ink"
          >
            Live <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-white/[0.08] bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="03"
              eyebrow="Selected Work"
              title="Products & Enterprise Systems"
              description="Selected builds spanning multi-tenant SaaS product architecture and enterprise software workflows."
            />
            <span
              id="work-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted"
            >
              Case Study &amp; Enterprise Scope
            </span>
          </div>
        </ScrollReveal>

        <div className="mt-14 space-y-10">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.slug} delay={idx * 0.08}>
              {project.layoutVariant === "flagship-saas" ? (
                <FarmOSShowcase project={project} />
              ) : (
                <StandardProjectShowcase project={project} />
              )}
            </ScrollReveal>
          ))}

          <ScrollReveal delay={projects.length * 0.08}>
            <EnterpriseSystemsCard />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
