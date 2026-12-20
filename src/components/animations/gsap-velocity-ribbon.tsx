"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const DISCIPLINES = [
  ".NET Core & C#",
  "Angular Architecture",
  "Node.js & Express",
  "PostgreSQL",
  "Multi-Tenant SaaS",
  "React & Next.js",
  "RESTful API Design",
  "Applied AI & RAG",
  "Big Data Workflows",
  "System Engineering",
];

/**
 * Scroll-velocity responsive architectural discipline ribbon.
 * Accelerates and subtly tilts in response to user scroll momentum,
 * and seamlessly reverses direction when scrolling upward.
 */
export function GsapVelocityRibbon() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();

    const ctx = gsap.context(() => {
      // Seamless infinite horizontal loop across half of duplicated content
      const loopTween = gsap.to(track, {
        xPercent: -50,
        duration: 34,
        ease: "none",
        repeat: -1,
      });

      const skewTo = gsap.quickTo(track, "skewX", {
        duration: 0.35,
        ease: "power3.out",
      });

      let speedResetTimer: number | undefined;

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const direction = self.direction >= 0 ? 1 : -1;
          const boost = gsap.utils.clamp(0, 4.5, Math.abs(velocity) / 480);
          const targetTimeScale = direction * (1 + boost);

          gsap.to(loopTween, {
            timeScale: targetTimeScale,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });

          const clampedSkew = gsap.utils.clamp(-5.5, 5.5, -velocity / 420);
          skewTo(clampedSkew);

          if (speedResetTimer) window.clearTimeout(speedResetTimer);
          speedResetTimer = window.setTimeout(() => {
            gsap.to(loopTween, {
              timeScale: direction,
              duration: 0.85,
              ease: "power3.out",
              overwrite: "auto",
            });
            skewTo(0);
          }, 120);
        },
      });

      // Pause gently on pointer hover for crisp legibility
      const onEnter = () => {
        gsap.to(loopTween, { timeScale: 0.2, duration: 0.4, overwrite: "auto" });
      };
      const onLeave = () => {
        gsap.to(loopTween, { timeScale: 1, duration: 0.5, overwrite: "auto" });
      };

      section.addEventListener("pointerenter", onEnter);
      section.addEventListener("pointerleave", onLeave);

      return () => {
        if (speedResetTimer) window.clearTimeout(speedResetTimer);
        section.removeEventListener("pointerenter", onEnter);
        section.removeEventListener("pointerleave", onLeave);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  const repeated = [...DISCIPLINES, ...DISCIPLINES];

  return (
    <div
      ref={sectionRef}
      aria-label="Core Engineering Disciplines"
      className="relative z-10 overflow-hidden border-y border-line bg-surface/55 py-4 backdrop-blur-sm select-none"
    >
      {/* Left & Right edge fades matching canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent sm:w-28"
      />

      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 will-change-transform sm:gap-12"
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 sm:gap-12"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary sm:text-xs">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 border border-amber-accent/65 bg-amber-accent/20"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
