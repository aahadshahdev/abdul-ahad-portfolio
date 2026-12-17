import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.08] bg-surface/25 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="02"
              eyebrow="Experience"
              title="Professional Engineering Timeline"
              description="Practical software delivery across enterprise .NET and Angular applications as well as full-stack MERN development."
            />
            <span
              id="experience-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted"
            >
              {experiences.length} Organizations
            </span>
          </div>
        </ScrollReveal>

        {/* Architectural Timeline */}
        <div className="relative mt-14 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-px before:bg-white/10 md:before:left-6">
          {experiences.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={idx * 0.08}>
              <article className="relative pl-11 md:pl-16">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border md:left-4 ${
                    exp.isCurrent
                      ? "border-emerald-400/60 bg-[#090A0C]"
                      : "border-white/25 bg-[#090A0C]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      exp.isCurrent ? "bg-emerald-400" : "bg-ink-muted"
                    }`}
                  />
                </span>

                <div className="border border-white/[0.09] bg-surface/80 p-6 transition-colors hover:border-white/20 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-5 lg:flex-row lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <ArchitecturalBadge variant="emerald">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Current Role
                          </ArchitecturalBadge>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-secondary">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <Briefcase className="h-3.5 w-3.5 text-amber-accent" aria-hidden="true" />
                          {exp.company}
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 lg:items-end">
                      <span className="border border-white/10 bg-canvas/80 px-3 py-1 font-mono text-xs text-amber-accent">
                        {exp.period}
                      </span>
                      {exp.associatedProject && (
                        <Link
                          href={`/work/${exp.associatedProject.slug}`}
                          className="group inline-flex items-center gap-1 font-mono text-xs text-steel-accent transition-colors hover:text-amber-accent"
                        >
                          <span>Project: {exp.associatedProject.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-amber-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {exp.technologies.map((tech) => (
                      <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
