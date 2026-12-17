import { Award, GraduationCap } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";

export function EducationSection() {
  const { education } = profile;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-white/[0.08] bg-surface/25 py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <SectionHeader
                index="05"
                eyebrow="Education"
                title="Academic Foundation"
                description="Formal Computer Science training forming the basis for software architecture, database modeling, and systems thinking."
              />
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delay={0.08}>
              <ArchitecturalFrame className="p-6 sm:p-8" showCorners>
                <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start">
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
                    <span className="border border-white/12 bg-canvas px-3 py-1.5 font-mono text-xs text-ink">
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
              </ArchitecturalFrame>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
