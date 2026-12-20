"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type GsapSpotlightCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
};

/**
 * Architectural card surface with zero-rerender GSAP cursor-tracking
 * radial surface wash and 1px hairline border illumination.
 */
export function GsapSpotlightCard({
  children,
  className,
  as = "div",
}: GsapSpotlightCardProps) {
  const ref = useRef<HTMLDivElement & HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !isFinePointer()) return;

    const { gsap } = getGsap();
    const state = { x: -400, y: -400 };
    const xTo = gsap.quickTo(state, "x", {
      duration: 0.28,
      ease: "power3.out",
      onUpdate: () => {
        el.style.setProperty("--spot-x", `${state.x.toFixed(1)}px`);
      },
    });
    const yTo = gsap.quickTo(state, "y", {
      duration: 0.28,
      ease: "power3.out",
      onUpdate: () => {
        el.style.setProperty("--spot-y", `${state.y.toFixed(1)}px`);
      },
    });

    const onEnter = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      state.x = event.clientX - rect.left;
      state.y = event.clientY - rect.top;
      el.style.setProperty("--spot-x", `${state.x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${state.y.toFixed(1)}px`);
      el.style.setProperty("--spot-opacity", "1");
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      xTo(event.clientX - rect.left);
      yTo(event.clientY - rect.top);
    };

    const onLeave = () => {
      el.style.setProperty("--spot-opacity", "0");
    };

    el.addEventListener("pointerenter", onEnter, { passive: true });
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (as === "article") {
    return (
      <article ref={ref} className={cn("gsap-spotlight", className)}>
        {children}
      </article>
    );
  }

  return (
    <div ref={ref} className={cn("gsap-spotlight", className)}>
      {children}
    </div>
  );
}
