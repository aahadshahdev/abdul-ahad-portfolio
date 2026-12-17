import { Compass, Layers, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";

const ENGINEERING_PILLARS = [
  {
    icon: Layers,
    title: "Full-Stack Ownership",
    detail:
      "Bridging Angular and React client architectures with structured .NET Core, Node.js, and PostgreSQL backends.",
  },
  {
    icon: ShieldCheck,
    title: "Production Discipline",
    detail:
      "Clean API contracts, relational schema design, and token-based session security built for maintainability.",
  },
  {
    icon: Compass,
    title: "Product Mindset",
    detail:
      "Translating complex domain workflows—like multi-tenant farm operations—into clear, bilingual interfaces.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.08] bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <ScrollReveal>
                <SectionHeader
                  index="01"
                  eyebrow="About"
                  title="Engineering software with structural clarity."
                />

                <ArchitecturalFrame className="mt-8 p-5" showCorners>
                  <dl className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                      <dt className="text-ink-muted">LOCATION</dt>
                      <dd className="text-ink">{profile.location}</dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                      <dt className="text-ink-muted">CURRENT ROLE</dt>
                      <dd className="text-amber-accent">Junior Software Engineer</dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                      <dt className="text-ink-muted">CORE STACK</dt>
                      <dd className="text-ink">.NET · Angular · Full-Stack</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-ink-muted">DEGREE</dt>
                      <dd className="text-steel-accent">BS CS · UET Peshawar</dd>
                    </div>
                  </dl>
                </ArchitecturalFrame>
              </ScrollReveal>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-8">
            <ScrollReveal delay={0.08}>
              <h3
                id="about-heading"
                className="font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl"
              >
                {profile.aboutLead}
              </h3>
            </ScrollReveal>

            <div className="mt-8 space-y-5 border-l border-white/10 pl-5 sm:pl-7">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <ScrollReveal key={paragraph} delay={0.12 + idx * 0.06}>
                  <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* Engineering Pillars */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ENGINEERING_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} delay={0.18 + idx * 0.06}>
                    <div className="flex h-full flex-col justify-between border border-white/[0.08] bg-surface/65 p-5 transition-colors hover:border-white/15 hover:bg-surface">
                      <div>
                        <div className="flex h-9 w-9 items-center justify-center border border-amber-accent/30 bg-amber-accent/10 text-amber-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h4 className="mt-4 font-display text-base font-semibold text-ink">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
