"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import portraitImage from "../../../public/images/abdul-ahad-portrait.png";
import { cn } from "@/lib/cn";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";

type HeroPortraitProps = {
  isFocused: boolean;
};

/**
 * Borderless studio portrait with GSAP multi-plane mouse parallax
 * and continuous architectural calibration ring rotation.
 */
export function HeroPortrait({ isFocused }: HeroPortraitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const ringWrapRef = useRef<HTMLDivElement>(null);
  const ringDashRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const ringDash = ringDashRef.current;
    if (!stage || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      // Smooth continuous rotation on dashed calibration ring
      if (ringDash) {
        gsap.to(ringDash, {
          rotation: 360,
          duration: 38,
          ease: "none",
          repeat: -1,
        });
      }

      if (!isFinePointer()) return;

      // Multi-plane parallax depth driven by gsap.quickTo
      const auraX = auraRef.current
        ? gsap.quickTo(auraRef.current, "x", { duration: 0.9, ease: "power3.out" })
        : null;
      const auraY = auraRef.current
        ? gsap.quickTo(auraRef.current, "y", { duration: 0.9, ease: "power3.out" })
        : null;

      const ringX = ringWrapRef.current
        ? gsap.quickTo(ringWrapRef.current, "x", { duration: 0.65, ease: "power3.out" })
        : null;
      const ringY = ringWrapRef.current
        ? gsap.quickTo(ringWrapRef.current, "y", { duration: 0.65, ease: "power3.out" })
        : null;

      const picX = portraitRef.current
        ? gsap.quickTo(portraitRef.current, "x", { duration: 0.55, ease: "power3.out" })
        : null;
      const picY = portraitRef.current
        ? gsap.quickTo(portraitRef.current, "y", { duration: 0.55, ease: "power3.out" })
        : null;
      const picRot = portraitRef.current
        ? gsap.quickTo(portraitRef.current, "rotation", {
            duration: 0.6,
            ease: "power3.out",
          })
        : null;

      const onPointerMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;

        auraX?.(-nx * 26);
        auraY?.(-ny * 20);
        ringX?.(nx * 18);
        ringY?.(ny * 14);
        picX?.(nx * 11);
        picY?.(ny * 8);
        picRot?.(nx * 1.1);
      };

      const onPointerLeave = () => {
        auraX?.(0);
        auraY?.(0);
        ringX?.(0);
        ringY?.(0);
        picX?.(0);
        picY?.(0);
        picRot?.(0);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);

      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onPointerLeave);
      };
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="relative h-full w-full select-none">
      {/* Soft radial studio rim-lighting (deep parallax plane) */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-6 transition-opacity duration-500 will-change-transform",
          isFocused ? "opacity-100" : "opacity-85"
        )}
        style={{
          background: [
            "radial-gradient(circle at 58% 36%, var(--portrait-rim-amber), transparent 66%)",
            "radial-gradient(circle at 30% 52%, var(--portrait-rim-tech), transparent 56%)",
            "radial-gradient(ellipse 62% 48% at 50% 64%, var(--portrait-rim-light), transparent 68%)",
          ].join(", "),
        }}
      />

      {/* Architectural rotating calibration ring behind portrait (mid parallax plane) */}
      <div
        ref={ringWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <div
          className={cn(
            "relative h-64 w-64 -translate-y-4 rounded-full border border-line transition-all duration-700 sm:h-80 sm:w-80",
            isFocused ? "scale-[1.045] border-amber-accent/45" : "scale-100"
          )}
        >
          <div
            ref={ringDashRef}
            className="absolute inset-3 rounded-full border border-dashed border-amber-accent/30 will-change-transform"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-accent/65" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-steel-accent/60" />
          </div>
          {/* Outer cardinal calibration ticks */}
          <span className="absolute -top-2 left-1/2 h-3 w-px -translate-x-1/2 bg-amber-accent/45" />
          <span className="absolute -bottom-2 left-1/2 h-3 w-px -translate-x-1/2 bg-amber-accent/45" />
          <span className="absolute top-1/2 -left-2 h-px w-3 -translate-y-1/2 bg-line-bold" />
          <span className="absolute top-1/2 -right-2 h-px w-3 -translate-y-1/2 bg-line-bold" />
        </div>
      </div>

      {/* Cutout portrait with soft bottom alpha fade directly into the hero canvas (front plane) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.65) 8%, black 22%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.65) 8%, black 22%, black 100%)",
        }}
      >
        <div
          ref={portraitRef}
          className={cn(
            "relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            isFocused ? "scale-[1.022]" : "scale-100"
          )}
        >
          <Image
            src={portraitImage}
            alt="Abdul Ahad Shah — Software Engineer"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 480px"
            className="object-contain object-bottom brightness-[0.99] contrast-[1.03]"
          />
        </div>
      </div>
    </div>
  );
}
