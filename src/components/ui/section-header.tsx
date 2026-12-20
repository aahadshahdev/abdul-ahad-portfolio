"use client";

import { useEffect, useRef } from "react";
import { GsapScrambleText } from "@/components/animations/gsap-scramble-text";
import { cn } from "@/lib/cn";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const rule = el.querySelector("[data-sh-rule]");
      const titleInner = el.querySelector("[data-sh-title]");
      const desc = el.querySelector("[data-sh-desc]");
      const eyebrowText = el.querySelector("[data-sh-eyebrow]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
        defaults: { ease: GSAP_EASE.architectural },
      });

      if (rule) {
        tl.fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, transformOrigin: "left center" }
        );
      }
      if (eyebrowText) {
        tl.fromTo(
          eyebrowText,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.55 },
          "-=0.5"
        );
      }
      if (titleInner) {
        tl.fromTo(
          titleInner,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, ease: GSAP_EASE.crisp },
          "-=0.45"
        );
      }
      if (desc) {
        tl.fromTo(
          desc,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.55"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={cn("max-w-2xl", className)}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
        <GsapScrambleText text={index} className="text-amber-accent" duration={0.55} />
        <span
          data-sh-rule
          className="h-px w-8 bg-amber-accent/55 will-change-transform"
          aria-hidden="true"
        />
        <span data-sh-eyebrow className="text-ink-muted">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-4 overflow-hidden pb-1 font-display text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
        <span data-sh-title className="block will-change-transform">
          {title}
        </span>
      </h2>
      {description && (
        <p data-sh-desc className="mt-4 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
