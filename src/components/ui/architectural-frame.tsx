"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

type ArchitecturalFrameProps = {
  children: ReactNode;
  className?: string;
  showCorners?: boolean;
};

/**
 * Editorial frame with 1px structural hairline border and precision corner ticks
 * that snap into calibration on scroll entry.
 */
export function ArchitecturalFrame({
  children,
  className,
  showCorners = true,
}: ArchitecturalFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !showCorners || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const tl = el.querySelector("[data-corner='tl']");
      const tr = el.querySelector("[data-corner='tr']");
      const bl = el.querySelector("[data-corner='bl']");
      const br = el.querySelector("[data-corner='br']");

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        defaults: { duration: 0.65, ease: GSAP_EASE.crisp },
      });

      if (tl) timeline.fromTo(tl, { x: -8, y: -8, opacity: 0 }, { x: 0, y: 0, opacity: 1 }, 0);
      if (tr) timeline.fromTo(tr, { x: 8, y: -8, opacity: 0 }, { x: 0, y: 0, opacity: 1 }, 0.05);
      if (bl) timeline.fromTo(bl, { x: -8, y: 8, opacity: 0 }, { x: 0, y: 0, opacity: 1 }, 0.05);
      if (br) timeline.fromTo(br, { x: 8, y: 8, opacity: 0 }, { x: 0, y: 0, opacity: 1 }, 0.1);
    }, el);

    return () => ctx.revert();
  }, [showCorners]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative border border-line bg-surface/80 backdrop-blur-sm transition-colors duration-300",
        className
      )}
    >
      {showCorners && (
        <>
          <span
            data-corner="tl"
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-amber-accent/80"
          />
          <span
            data-corner="tr"
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-amber-accent/80"
          />
          <span
            data-corner="bl"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-amber-accent/80"
          />
          <span
            data-corner="br"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-amber-accent/80"
          />
        </>
      )}
      {children}
    </div>
  );
}
