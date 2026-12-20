"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type GsapMagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/**
 * Tactile spring-damped magnetic pull powered by gsap.quickTo.
 * Automatically disabled on touch devices and reduced-motion preferences.
 */
export function GsapMagnetic({
  children,
  strength = 0.28,
  className,
}: GsapMagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !isFinePointer()) return;

    const { gsap } = getGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.42)",
        overwrite: "auto",
      });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </div>
  );
}
