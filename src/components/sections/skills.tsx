"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";
import type { SkillCategoryId } from "@/types/portfolio";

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
      className="relative bg-surface/35 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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
                    "relative border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-amber-accent",
                    isActive
                      ? "border-amber-accent font-semibold text-amber-ink"
                      : "border-line-strong bg-surface text-ink-secondary hover:border-line-bold hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-amber-accent"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid (Framer Motion layout + GSAP Spotlight Card Illumination) */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(activeCategory !== "all" && "md:col-span-2")}
              >
                <GsapSpotlightCard
                  as="article"
                  className="flex h-full flex-col justify-between border border-line bg-surface/85 p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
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
                          className="group border border-line bg-canvas/75 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-accent/45"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-medium text-ink transition-colors group-hover:text-amber-accent">
                              {skill.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 bg-line-bold transition-colors group-hover:bg-amber-accent"
                            />
                          </div>
                          <p className="mt-1 text-xs leading-snug text-ink-muted">
                            {skill.context}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GsapSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
