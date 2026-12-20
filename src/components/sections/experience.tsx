"use client";

import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { experiences } from "@/data/experience";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    if (!section || !timeline || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Signature scroll-scrubbed amber conduit drawing down the timeline
      gsap.fromTo(
        "[data-exp-progress-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: timeline,
            start: "top 72%",
            end: "bottom 68%",
            scrub: 0.55,
          },
        }
      );

      // Each timeline card & node illuminates sequentially on scroll
      const items = gsap.utils.toArray<HTMLElement>("[data-exp-item]");
      items.forEach((item) => {
        const card = item.querySelector("[data-exp-card]");
        const node = item.querySelector("[data-exp-node]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        });

        if (node) {
          tl.fromTo(
            node,
            { scale: 0.5, opacity: 0.25 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              ease: "back.out(2.2)",
            }
          );
        }

        if (card) {
          tl.fromTo(
            card,
            { x: 26, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: GSAP_EASE.architectural,
            },
            "-=0.32"
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-surface/35 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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

        {/* Architectural Scroll-Drawn Timeline */}
        <div ref={timelineRef} className="relative mt-14 space-y-8">
          {/* Base inactive vertical track */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-3.5 w-px bg-line-strong md:left-6"
          />
          {/* GSAP Scroll-scrubbed glowing amber progress conduit */}
          <span
            data-exp-progress-line
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-3.5 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-emerald-accent via-amber-accent to-steel-accent will-change-transform md:left-6"
          />

          {experiences.map((exp) => (
            <article
              key={exp.id}
              data-exp-item
              className="relative pl-11 md:pl-16"
            >
              {/* Timeline Node */}
              <span
                data-exp-node
                aria-hidden="true"
                className={`absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border md:left-4 ${
                  exp.isCurrent
                    ? "border-emerald-accent/70 bg-canvas shadow-[0_0_12px_rgba(52,211,153,0.35)]"
                    : "border-amber-accent/65 bg-canvas"
                }`}
              >
                {exp.isCurrent && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent/45" />
                )}
                <span
                  className={`relative h-1.5 w-1.5 rounded-full ${
                    exp.isCurrent ? "bg-emerald-accent" : "bg-amber-accent"
                  }`}
                />
              </span>

              <div data-exp-card className="will-change-transform">
                <GsapSpotlightCard className="border border-line bg-surface/85 p-6 transition-colors duration-300 hover:bg-surface sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <ArchitecturalBadge variant="emerald">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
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
                      <span className="border border-line-strong bg-canvas/80 px-3 py-1 font-mono text-xs text-amber-accent">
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

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                    {exp.technologies.map((tech) => (
                      <ArchitecturalBadge key={tech}>{tech}</ArchitecturalBadge>
                    ))}
                  </div>
                </GsapSpotlightCard>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
