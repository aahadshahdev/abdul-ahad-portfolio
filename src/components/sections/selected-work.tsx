"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { GsapMagnetic } from "@/components/animations/gsap-magnetic";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { ArchitecturalButton } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/data/projects";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";
import type { ProjectItem } from "@/types/portfolio";
import { AgriStackVisual, EnterpriseSystemsVisual } from "./project-visuals";

function AgriStackShowcase({ project }: { project: ProjectItem }) {
  const implemented = project.capabilities.filter((c) => c.status === "implemented");
  const planned = project.capabilities.filter((c) => c.status === "planned");

  return (
    <GsapSpotlightCard
      as="article"
      className="border border-line-strong bg-surface/65 p-6 transition-colors duration-300 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Interactive SaaS Architecture Visual */}
        <div data-work-visual className="will-change-transform lg:col-span-6">
          <AgriStackVisual liveUrl={project.links?.live} />
        </div>

        {/* Right Editorial Details */}
        <div data-work-copy className="flex flex-col justify-between lg:col-span-6">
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
              {project.links?.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-amber-accent"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-6 w-6 text-amber-accent opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              ) : (
                project.title
              )}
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
                    data-work-chip
                    className="flex items-start gap-2 text-xs leading-snug text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-accent"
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
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {project.allTechnologies.map((tech) => (
                <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.links?.live && (
              <GsapMagnetic strength={0.22}>
                <ArchitecturalButton
                  href={project.links.live}
                  external
                  variant="primary"
                  size="md"
                >
                  <span>Explore Live Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </ArchitecturalButton>
              </GsapMagnetic>
            )}

            <GsapMagnetic strength={0.18}>
              <ArchitecturalButton
                href={`/work/${project.slug}`}
                variant={project.links?.live ? "secondary" : "primary"}
                size="md"
              >
                <span>Inspect Case Study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ArchitecturalButton>
            </GsapMagnetic>
          </div>
        </div>
      </div>
    </GsapSpotlightCard>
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
  "Node.js",
  "PostgreSQL",
  "Big Data & ETL",
  "REST APIs",
];

function EnterpriseSystemsCard() {
  return (
    <GsapSpotlightCard
      as="article"
      className="border border-line-strong bg-surface/50 p-6 transition-colors duration-300 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Details */}
        <div
          data-work-copy
          className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6"
        >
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
                  data-work-chip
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

            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {ENTERPRISE_TECHNOLOGIES.map((tech) => (
                <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
              ))}
            </div>
          </div>
        </div>

        {/* Right Enterprise Blueprint Visual */}
        <div
          data-work-visual
          className="order-1 will-change-transform lg:order-2 lg:col-span-6"
        >
          <EnterpriseSystemsVisual />
        </div>
      </div>
    </GsapSpotlightCard>
  );
}

function StandardProjectShowcase({ project }: { project: ProjectItem }) {
  return (
    <GsapSpotlightCard
      as="article"
      className="flex flex-col justify-between border border-line-strong bg-surface/65 p-6 sm:p-8"
    >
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

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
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
    </GsapSpotlightCard>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-work-block]");
      blocks.forEach((block) => {
        const visual = block.querySelector("[data-work-visual]");
        const copy = block.querySelector("[data-work-copy]");
        const chips = block.querySelectorAll("[data-work-chip]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: "top 82%",
            once: true,
          },
          defaults: { ease: GSAP_EASE.architectural },
        });

        tl.fromTo(
          block,
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: GSAP_EASE.crisp }
        );

        if (copy) {
          tl.fromTo(
            copy,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72 },
            "-=0.65"
          );
        }

        if (chips.length > 0) {
          tl.fromTo(
            chips,
            { x: -10, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.45, stagger: 0.045 },
            "-=0.5"
          );
        }

        // Subtle continuous scroll-depth parallax on each visual schematic panel
        if (visual) {
          gsap.fromTo(
            visual,
            { y: 18 },
            {
              y: -18,
              ease: "none",
              scrollTrigger: {
                trigger: block,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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

        <div className="mt-14 space-y-10">
          {projects.map((project) => (
            <div key={project.slug} data-work-block className="will-change-transform">
              {project.layoutVariant === "flagship-saas" ? (
                <AgriStackShowcase project={project} />
              ) : (
                <StandardProjectShowcase project={project} />
              )}
            </div>
          ))}

          <div data-work-block className="will-change-transform">
            <EnterpriseSystemsCard />
          </div>
        </div>
      </div>
    </section>
  );
}
