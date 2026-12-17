"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";
import type { SkillCategoryId } from "@/types/portfolio";
import { useState } from "react";

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All Domains" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & APIs" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools" },
  { id: "ai", label: "AI & Emerging" },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>("all");

  const visibleCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.08] bg-surface/25 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeader
              index="04"
              eyebrow="Technical Expertise"
              title="Engineering Stack & Capabilities"
              description="Technologies organized by architectural layer—from client interfaces and backend APIs to data persistence and applied AI workflows."
            />

            {/* Interactive Category Filter */}
            <div
              id="skills-heading"
              role="group"
              aria-label="Filter technical skills by domain"
              className="flex flex-wrap gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={cn(
                      "border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-amber-accent",
                      isActive
                        ? "border-amber-accent bg-amber-accent text-[#090A0C] font-semibold"
                        : "border-white/12 bg-surface text-ink-secondary hover:border-white/25 hover:text-ink"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "flex flex-col justify-between border border-white/[0.09] bg-surface/80 p-6 sm:p-7",
                  activeCategory !== "all" && "md:col-span-2"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-accent">
                        {category.code}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                        {category.title}
                      </h3>
                    </div>

                    {category.isExploration ? (
                      <ArchitecturalBadge variant="steel">
                        Learning &amp; Applied in Projects
                      </ArchitecturalBadge>
                    ) : (
                      <span className="font-mono text-xs text-ink-muted">
                        {category.items.length} Technologies
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="group border border-white/[0.06] bg-canvas/70 px-3.5 py-3 transition-colors hover:border-amber-accent/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-medium text-ink transition-colors group-hover:text-amber-accent">
                            {skill.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-white/15 transition-colors group-hover:bg-amber-accent"
                          />
                        </div>
                        <p className="mt-1 text-xs leading-snug text-ink-muted">
                          {skill.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
