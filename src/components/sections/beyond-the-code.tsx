import { Bot, Cpu, Sparkles, Workflow } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";

const INTEREST_ICONS = [Sparkles, Bot, Cpu, Workflow];

export function BeyondTheCodeSection() {
  return (
    <section
      id="interests"
      aria-labelledby="beyond-heading"
      className="relative border-t border-white/[0.08] bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              index="05"
              eyebrow="Current Focus & Curiosity"
              title={profile.interests.heading}
              description={profile.interests.intro}
            />
            <ArchitecturalBadge variant="steel" className="self-start md:self-end">
              Applied AI &amp; Active Projects
            </ArchitecturalBadge>
          </div>
        </ScrollReveal>

        <div
          id="beyond-heading"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {profile.interests.items.map((item, idx) => {
            const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length] ?? Sparkles;
            return (
              <ScrollReveal key={item.title} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between border border-white/[0.09] bg-surface/65 p-6 transition-colors hover:border-steel-accent/40 hover:bg-surface">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center border border-steel-accent/30 bg-steel-accent/10 text-steel-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Learning &amp; Applied in Projects
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
