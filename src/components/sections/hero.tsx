"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Terminal } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { HeroPortrait } from "@/components/sections/hero-portrait";
import { ArchitecturalButton } from "@/components/ui/button";
import { profile, socialLinks } from "@/data/profile";

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const [portraitFocused, setPortraitFocused] = useState(false);

  const githubLink = socialLinks.find((link) => link.platform === "github");
  const linkedinLink = socialLinks.find((link) => link.platform === "linkedin");

  return (
    <section
      id="home"
      onPointerLeave={() => setPortraitFocused(false)}
      aria-label="Hero Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-canvas bg-architectural-grid pt-24 pb-10 md:pt-28 md:pb-12"
    >
      {/* Subtle architectural gradient wash (non-neon, restrained obsidian depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 75% 42%, rgba(229, 169, 60, 0.065), transparent 70%), radial-gradient(ellipse 50% 45% at 22% 28%, rgba(125, 211, 252, 0.045), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Telemetry Strip */}
        <Reveal delay={0.05} yOffset={12}>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 md:mb-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-white/10 bg-surface/90 px-3 py-1 font-mono text-[11px] text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                <span>{profile.availabilityLabel}</span>
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:inline">
                .NET Core · Angular · Full-Stack · AI Systems
              </span>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              00 / OVERVIEW
            </span>
          </div>
        </Reveal>

        {/* Main 12-Column Asymmetric Studio Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1} yOffset={14}>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-amber-accent">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profile.name} — Software Engineer</span>
              </div>
            </Reveal>

            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: ARCHITECTURAL_EASE }}
                className="block"
              >
                {profile.heroHeadline[0]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
                className="mt-1 block"
              >
                I Engineer{" "}
                <span className="relative inline-block text-amber-accent">
                  Experiences.
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-1 left-0 h-px bg-amber-accent/50"
                  />
                </span>
              </motion.span>
            </h1>

            <Reveal delay={0.32} yOffset={16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {profile.heroSubheadline}
              </p>
            </Reveal>

            {/* Primary & Secondary CTAs */}
            <Reveal delay={0.4} yOffset={16}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
                <ArchitecturalButton
                  href="/#work"
                  variant="primary"
                  size="lg"
                  onMouseEnter={() => setPortraitFocused(true)}
                  onMouseLeave={() => setPortraitFocused(false)}
                  onFocus={() => setPortraitFocused(true)}
                  onBlur={() => setPortraitFocused(false)}
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ArchitecturalButton>

                <ArchitecturalButton href="/#contact" variant="secondary" size="lg">
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-accent" />
                </ArchitecturalButton>
              </div>
            </Reveal>

            {/* Social Links & Architectural Meta */}
            <Reveal delay={0.48} yOffset={12}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.08] pt-6">
                {githubLink && (
                  <a
                    href={githubLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
                  >
                    <span className="text-ink-muted transition-colors group-hover:text-amber-accent">
                      GH /
                    </span>
                    <span>{githubLink.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                {linkedinLink && (
                  <a
                    href={linkedinLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
                  >
                    <span className="text-ink-muted transition-colors group-hover:text-amber-accent">
                      IN /
                    </span>
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                <span className="font-mono text-[11px] text-ink-muted sm:ml-auto">
                  TAK Devs · UET Peshawar &apos;24
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Borderless Portrait Stage */}
          <div className="lg:col-span-5">
            <Reveal delay={0.22} yOffset={20}>
              <div
                onMouseEnter={() => setPortraitFocused(true)}
                onMouseLeave={() => setPortraitFocused(false)}
                className="relative mx-auto h-[380px] w-full max-w-[440px] sm:h-[440px] lg:h-[500px] lg:max-w-none"
              >
                <HeroPortrait isFocused={portraitFocused} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#about"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-white/15 bg-surface transition-colors group-hover:border-amber-accent/60">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
          Architectural Precision · Systems in Motion
        </span>
      </div>
    </section>
  );
}
