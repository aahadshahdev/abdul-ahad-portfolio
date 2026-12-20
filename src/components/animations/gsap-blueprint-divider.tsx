"use client";

import { useEffect, useRef } from "react";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type GsapBlueprintDividerProps = {
  className?: string;
  showTicks?: boolean;
};

/**
 * Scroll-drawn 1px architectural hairline rule with precision crosshair corner ticks.
 */
export function GsapBlueprintDivider({
  className,
  showTicks = true,
}: GsapBlueprintDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const line = el.querySelector("[data-bp-line]");
      const ticks = el.querySelectorAll("[data-bp-tick]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: GSAP_EASE.architectural,
            transformOrigin: "left center",
          }
        );
      }

      if (ticks.length > 0) {
        tl.fromTo(
          ticks,
          { scale: 0, rotate: -90, opacity: 0 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: GSAP_EASE.crisp,
          },
          "-=0.7"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative mx-auto h-px w-full max-w-7xl px-5 sm:px-8 lg:px-12",
        className
      )}
    >
      <div className="relative h-px w-full">
        <div
          data-bp-line
          className="h-px w-full bg-gradient-to-r from-amber-accent/55 via-line-strong to-transparent will-change-transform"
        />
        {showTicks && (
          <>
            <span
              data-bp-tick
              className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] leading-none text-amber-accent/80"
            >
              +
            </span>
            <span
              data-bp-tick
              className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 font-mono text-[10px] leading-none text-ink-muted"
            >
              +
            </span>
          </>
        )}
      </div>
    </div>
  );
}
