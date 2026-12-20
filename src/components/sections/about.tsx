"use client";

import { Compass, Layers, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Scroll-drawn vertical narrative rail
      gsap.fromTo(
        "[data-about-rail]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: "[data-about-narrative]",
            start: "top 80%",
            end: "bottom 62%",
            scrub: 0.65,
          },
        }
      );

      // Lead headline masked slide-up
      gsap.fromTo(
        "[data-about-lead]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: GSAP_EASE.architectural,
          scrollTrigger: {
            trigger: "[data-about-lead]",
            start: "top 86%",
            once: true,
          },
        }
      );

      // Narrative paragraphs crisp stagger
      gsap.fromTo(
        "[data-about-para]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.11,
          ease: GSAP_EASE.architectural,
          scrollTrigger: {
            trigger: "[data-about-narrative]",
            start: "top 84%",
            once: true,
          },
        }
      );

      // Pillar cards architectural stagger
      gsap.fromTo(
        "[data-about-pillar]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: GSAP_EASE.crisp,
          scrollTrigger: {
            trigger: "[data-about-pillars]",
            start: "top 86%",
            once: true,
          },
        }
      );

      // Meta spec rows slide-in
      gsap.fromTo(
        "[data-about-meta]",
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: GSAP_EASE.architectural,
          scrollTrigger: {
            trigger: "[data-about-frame]",
            start: "top 86%",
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
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionHeader
                index="01"
                eyebrow="About"
                title="Engineering software with structural clarity."
              />

              <div data-about-frame>
                <ArchitecturalFrame className="mt-8 p-5" showCorners>
                  <dl className="space-y-4 font-mono text-xs">
                    <div
                      data-about-meta
                      className="flex items-center justify-between border-b border-line pb-3"
                    >
                      <dt className="text-ink-muted">LOCATION</dt>
                      <dd className="text-ink">{profile.location}</dd>
                    </div>
                    <div
                      data-about-meta
                      className="flex items-center justify-between border-b border-line pb-3"
                    >
                      <dt className="text-ink-muted">CURRENT ROLE</dt>
                      <dd className="text-amber-accent">Junior Software Engineer</dd>
                    </div>
                    <div
                      data-about-meta
                      className="flex items-center justify-between border-b border-line pb-3"
                    >
                      <dt className="text-ink-muted">CORE STACK</dt>
                      <dd className="text-ink">.NET · Angular · Node.js</dd>
                    </div>
                    <div
                      data-about-meta
                      className="flex items-center justify-between"
                    >
                      <dt className="text-ink-muted">DEGREE</dt>
                      <dd className="text-steel-accent">BS CS · UET Peshawar</dd>
                    </div>
                  </dl>
                </ArchitecturalFrame>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-8">
            <h3
              id="about-heading"
              data-about-lead
              className="font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl"
            >
              {profile.aboutLead}
            </h3>

            <div
              data-about-narrative
              className="relative mt-8 space-y-5 pl-5 sm:pl-7"
            >
              {/* Base subtle rail */}
              <span
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-px bg-line-strong"
              />
              {/* Scroll-drawn amber conduit rail */}
              <span
                data-about-rail
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-px bg-gradient-to-b from-amber-accent via-amber-accent/70 to-steel-accent will-change-transform"
              />
              {profile.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  data-about-para
                  className="text-base leading-relaxed text-ink-secondary sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Engineering Pillars with GSAP Spotlight Cards */}
            <div
              data-about-pillars
              className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {ENGINEERING_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} data-about-pillar>
                    <GsapSpotlightCard className="group flex h-full flex-col justify-between border border-line bg-surface/75 p-5 transition-colors duration-300 hover:bg-surface">
                      <div>
                        <div className="flex h-9 w-9 items-center justify-center border border-amber-accent/30 bg-amber-accent/10 text-amber-accent transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h4 className="mt-4 font-display text-base font-semibold text-ink">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {pillar.detail}
                        </p>
                      </div>
                    </GsapSpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
