"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GsapMagnetic } from "@/components/animations/gsap-magnetic";
import { GsapScrambleText } from "@/components/animations/gsap-scramble-text";
import { HeroPortrait } from "@/components/sections/hero-portrait";
import { ArchitecturalButton } from "@/components/ui/button";
import { profile, socialLinks } from "@/data/profile";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

export function HeroSection() {
  const [portraitFocused, setPortraitFocused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const editorialRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const githubLink = socialLinks.find((link) => link.platform === "github");
  const linkedinLink = socialLinks.find((link) => link.platform === "linkedin");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    // Detect if preloader curtain is running on first session visit
    let introDelay = 0.06;
    try {
      if (window.sessionStorage.getItem("aas_portfolio_intro_seen") !== "1") {
        introDelay = 0.85;
      }
    } catch {
      introDelay = 0.06;
    }

    const ctx = gsap.context(() => {
      // Initial states set immediately on mount to avoid visual pop
      gsap.set("[data-hero-mask]", { yPercent: 112, opacity: 0 });
      gsap.set("[data-hero-fade]", { y: 20, opacity: 0 });
      gsap.set("[data-hero-line]", { scaleX: 0, transformOrigin: "left center" });
      gsap.set("[data-hero-portrait]", {
        opacity: 0,
        y: 28,
        scale: 0.965,
      });

      const tl = gsap.timeline({
        delay: introDelay,
        defaults: { ease: GSAP_EASE.architectural },
      });

      tl.to(telemetryRef.current, { opacity: 1, y: 0, duration: 0.65 })
        .to(
          "[data-hero-mask]",
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.1,
            ease: GSAP_EASE.crisp,
          },
          "-=0.45"
        )
        .to(
          "[data-hero-line]",
          {
            scaleX: 1,
            duration: 0.85,
            ease: GSAP_EASE.architectural,
          },
          "-=0.65"
        )
        .to(
          "[data-hero-portrait]",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.15,
            ease: GSAP_EASE.architectural,
          },
          "-=0.95"
        )
        .to(
          "[data-hero-fade]",
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.075,
          },
          "-=0.78"
        );

      // Scroll-linked multi-plane depth separation as user exits hero
      if (editorialRef.current) {
        gsap.to(editorialRef.current, {
          y: -58,
          opacity: 0.28,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -26,
          scale: 1.035,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        });
      }

      if (telemetryRef.current) {
        gsap.to(telemetryRef.current, {
          y: -20,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "55% top",
            scrub: 0.5,
          },
        });
      }

      if (scrollHintRef.current) {
        gsap.to(scrollHintRef.current, {
          y: 16,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "32% top",
            scrub: 0.4,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerLeave={() => setPortraitFocused(false)}
      aria-label="Hero Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10 md:pt-28 md:pb-12"
    >
      {/* Subtle architectural gradient wash (adapts to light & dark theme tokens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 75% 42%, var(--hero-glow-amber), transparent 70%), radial-gradient(ellipse 50% 45% at 22% 28%, var(--hero-glow-tech), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Telemetry Strip */}
        <div
          ref={telemetryRef}
          data-hero-fade
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 will-change-transform md:mb-12"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-line-strong bg-surface/90 px-3 py-1 font-mono text-[11px] text-ink-secondary">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-accent" />
              </span>
              <span>{profile.availabilityLabel}</span>
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:inline">
              .NET Core · Angular · Node.js · AI Systems
            </span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <GsapScrambleText text="00 / OVERVIEW" duration={0.8} delay={0.35} />
          </span>
        </div>

        {/* Main 12-Column Asymmetric Studio Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div ref={editorialRef} className="will-change-transform lg:col-span-7">
            <div
              data-hero-fade
              className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-amber-accent"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <GsapScrambleText
                text={`${profile.name} — Software Engineer`}
                duration={0.9}
                delay={0.2}
              />
            </div>

            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
              <span className="block overflow-hidden pb-1">
                <span data-hero-mask className="block will-change-transform">
                  {profile.heroHeadline[0]}
                </span>
              </span>
              <span className="mt-1 block overflow-hidden pb-2">
                <span data-hero-mask className="block will-change-transform">
                  I Engineer{" "}
                  <span className="relative inline-block text-amber-accent">
                    Experiences.
                    <span
                      data-hero-line
                      aria-hidden="true"
                      className="absolute right-0 -bottom-1 left-0 h-[2px] bg-amber-accent/75 will-change-transform"
                    />
                  </span>
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {profile.heroSubheadline}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div
              data-hero-fade
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10"
            >
              <GsapMagnetic strength={0.24}>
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
              </GsapMagnetic>

              <GsapMagnetic strength={0.2}>
                <ArchitecturalButton href="/#contact" variant="secondary" size="lg">
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-accent" />
                </ArchitecturalButton>
              </GsapMagnetic>
            </div>

            {/* Social Links & Architectural Meta */}
            <div
              data-hero-fade
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6"
            >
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
          </div>

          {/* Right Borderless Portrait Stage */}
          <div ref={portraitWrapRef} className="will-change-transform lg:col-span-5">
            <div
              data-hero-portrait
              onMouseEnter={() => setPortraitFocused(true)}
              onMouseLeave={() => setPortraitFocused(false)}
              className="relative mx-auto h-[380px] w-full max-w-[440px] will-change-transform sm:h-[440px] lg:h-[500px] lg:max-w-none"
            >
              <HeroPortrait isFocused={portraitFocused} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        ref={scrollHintRef}
        data-hero-fade
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-5 will-change-transform sm:px-8 lg:px-12"
      >
        <a
          href="#about"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-line-strong bg-surface transition-colors group-hover:border-amber-accent/60">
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
