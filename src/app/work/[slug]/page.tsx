import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AgriStackVisual,
  EnterpriseSystemsVisual,
} from "@/components/sections/project-visuals";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { ArchitecturalButton } from "@/components/ui/button";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { getProjectBySlug, projects } from "@/data/projects";
import { profile } from "@/data/profile";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profile.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  const implemented = project.capabilities.filter(
    (c) => c.status === "implemented"
  );
  const planned = project.capabilities.filter((c) => c.status === "planned");

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-amber-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-mono text-xs text-ink-muted">
            CASE STUDY {project.index} / {project.category.toUpperCase()}
          </span>
        </div>

        {/* Project Hero Header */}
        <header className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <ArchitecturalBadge variant="amber">
                {project.category}
              </ArchitecturalBadge>
              <span className="font-mono text-xs text-ink-muted">
                {project.contextLabel}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              {project.title}
            </h1>

            <p className="mt-3 font-mono text-sm text-steel-accent">
              {project.tagline}
            </p>

            <p className="mt-6 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {project.overview}
            </p>

            {project.isConfidential && (
              <div className="mt-6 flex items-start gap-3 border border-steel-accent/25 bg-steel-accent/5 p-4">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-steel-accent"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Presented at an architectural scope level to respect client
                  confidentiality. Proprietary code, endpoints, and internal
                  business metrics are intentionally excluded.
                </p>
              </div>
            )}

            {/* Links if available */}
            {(project.links?.github || project.links?.live) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.live && (
                  <ArchitecturalButton
                    href={project.links.live}
                    external
                    variant="primary"
                  >
                    <span>Explore Live Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </ArchitecturalButton>
                )}
                {project.links.github && (
                  <ArchitecturalButton
                    href={project.links.github}
                    external
                    variant="secondary"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </ArchitecturalButton>
                )}
              </div>
            )}
          </div>

          {/* Visual Schematic */}
          <div className="lg:col-span-6">
            {project.layoutVariant === "flagship-saas" ? (
              <AgriStackVisual liveUrl={project.links?.live} />
            ) : (
              <EnterpriseSystemsVisual />
            )}
          </div>
        </header>

        {/* Architecture Notes & Technology Matrix */}
        <section
          aria-label="Technical Architecture and Capabilities"
          className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-14 lg:grid-cols-12"
        >
          {/* Left: Architecture & Capabilities */}
          <div className="space-y-8 lg:col-span-7">
            <div className="border border-line bg-surface/80 p-6 sm:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-amber-accent">
                Architecture &amp; Engineering Notes
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber-accent"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-line bg-surface/80 p-6 sm:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-accent">
                Implemented Capabilities
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {implemented.map((cap) => (
                  <div
                    key={cap.label}
                    className="border border-line bg-canvas/80 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-accent"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm font-semibold text-ink">
                        {cap.label}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>

              {planned.length > 0 && (
                <div className="mt-8 border-t border-dashed border-line-strong pt-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-amber-accent">
                    Planned / Under Development
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {planned.map((cap) => (
                      <div
                        key={cap.label}
                        className="border border-dashed border-amber-accent/35 bg-amber-accent/[0.04] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink">
                            <Clock
                              className="h-3.5 w-3.5 text-amber-accent"
                              aria-hidden="true"
                            />
                            {cap.label}
                          </span>
                          <ArchitecturalBadge variant="planned">
                            Planned
                          </ArchitecturalBadge>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                          {cap.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Technology Breakdown */}
          <aside className="space-y-6 lg:col-span-5">
            <ArchitecturalFrame className="p-6 sm:p-8" showCorners>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel-accent">
                Technology Stack Breakdown
              </h2>
              <div className="mt-6 space-y-6">
                {project.technologies.map((group) => (
                  <div
                    key={group.group}
                    className="border-b border-line pb-5 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      {group.group}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ArchitecturalFrame>

            <div className="border border-line bg-surface/70 p-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Want to discuss this architecture?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Reach out to talk through full-stack architecture, .NET &amp;
                Angular systems, or SaaS product engineering.
              </p>
              <div className="mt-5">
                <ArchitecturalButton href="/#contact" variant="primary" size="md">
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </ArchitecturalButton>
              </div>
            </div>
          </aside>
        </section>

        {/* Next Project Navigation */}
        {nextProject && (
          <div className="mt-16 border-t border-line pt-10">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 border border-line bg-surface/60 p-6 transition-colors hover:border-amber-accent/50 hover:bg-surface sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Next Case Study · {nextProject.index}
                </span>
                <p className="mt-2 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-amber-accent">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {nextProject.tagline}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 font-mono text-xs text-amber-accent">
                <span>Inspect Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
