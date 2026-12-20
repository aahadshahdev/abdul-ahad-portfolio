"use client";

import { Award, GraduationCap } from "lucide-react";
import { useEffect, useRef } from "react";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

export function EducationSection() {
  const { education } = profile;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-edu-card]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: GSAP_EASE.crisp,
          scrollTrigger: {
            trigger: "[data-edu-card]",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-edu-item]",
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: GSAP_EASE.architectural,
          scrollTrigger: {
            trigger: "[data-edu-card]",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-surface/35 py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              index="05"
              eyebrow="Education"
              title="Academic Foundation"
              description="Formal Computer Science training forming the basis for software architecture, database modeling, and systems thinking."
            />
          </div>

          <div data-edu-card className="will-change-transform lg:col-span-7">
            <ArchitecturalFrame showCorners className="border-0 bg-transparent backdrop-blur-none">
              <GsapSpotlightCard className="border border-line bg-surface/85 p-6 backdrop-blur-sm sm:p-8">
                <div className="flex flex-col justify-between gap-5 border-b border-line pb-6 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-amber-accent">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3
                      id="education-heading"
                      className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                    >
                      {education.degree}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-secondary sm:text-base">
                      {education.institution}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-row gap-3 sm:flex-col sm:items-end">
                    <span className="border border-line-strong bg-canvas px-3 py-1.5 font-mono text-xs text-ink">
                      Class of {education.graduationYear}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-amber-accent/35 bg-amber-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-amber-accent">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      CGPA {education.cgpa}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {education.highlights.map((item) => (
                    <li
                      key={item}
                      data-edu-item
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-steel-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GsapSpotlightCard>
            </ArchitecturalFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
