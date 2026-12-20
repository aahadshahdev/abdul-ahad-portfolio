"use client";

import { useEffect, useRef } from "react";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";

/**
 * Ultra-subtle trailing architectural precision ring cursor.
 * Never hides the native OS cursor; desktop fine-pointer only.
 */
export function GsapCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot || prefersReducedMotion() || !isFinePointer()) return;

    const { gsap } = getGsap();

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let visible = false;
    let activeInteractive = false;

    const setInteractive = (isActive: boolean) => {
      if (isActive === activeInteractive) return;
      activeInteractive = isActive;

      gsap.to(ring, {
        scale: isActive ? 1.65 : 1,
        borderColor: isActive
          ? "var(--accent-primary)"
          : "var(--border-strong)",
        backgroundColor: isActive
          ? "var(--accent-primary-soft)"
          : "transparent",
        duration: 0.28,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(dot, {
        scale: isActive ? 0.45 : 1,
        opacity: visible ? (isActive ? 0.95 : 0.7) : 0,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onMove = (event: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.25, ease: "power2.out" });
      }
      ringX(event.clientX);
      ringY(event.clientY);
      dotX(event.clientX);
      dotY(event.clientY);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      setInteractive(interactive);
    };

    const onLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.22 });
    };

    const onDown = () => {
      gsap.to(ring, { scale: activeInteractive ? 1.3 : 0.82, duration: 0.14 });
    };

    const onUp = () => {
      gsap.to(ring, { scale: activeInteractive ? 1.65 : 1, duration: 0.25, ease: "power3.out" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden md:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-line-bold opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1 w-1 rounded-full bg-amber-accent opacity-0 will-change-transform"
      />
    </div>
  );
}
