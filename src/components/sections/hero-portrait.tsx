"use client";

import Image from "next/image";
import portraitImage from "../../../public/images/abdul-ahad-portrait.png";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

type HeroPortraitProps = {
  isFocused: boolean;
};

/**
 * Borderless studio portrait that blends directly into the hero obsidian grid.
 */
export function HeroPortrait({ isFocused }: HeroPortraitProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full select-none">
      {/* Soft radial studio rim-lighting (fades to transparent before container edges) */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-6 transition-opacity duration-500",
          isFocused ? "opacity-100" : "opacity-85"
        )}
        style={{
          background: [
            "radial-gradient(circle at 58% 36%, rgba(229, 169, 60, 0.22), rgba(229, 169, 60, 0.06) 38%, transparent 66%)",
            "radial-gradient(circle at 30% 52%, rgba(125, 211, 252, 0.14), transparent 56%)",
            "radial-gradient(ellipse 62% 48% at 50% 64%, rgba(255, 255, 255, 0.045), transparent 68%)",
          ].join(", "),
        }}
      />

      {/* Subtle circular architectural halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className={cn(
            "h-64 w-64 -translate-y-4 rounded-full border border-white/[0.06] transition-transform duration-700 sm:h-80 sm:w-80",
            !reducedMotion && isFocused ? "scale-[1.03] border-amber-accent/20" : "scale-100"
          )}
        />
      </div>

      {/* Cutout portrait with soft bottom alpha fade directly into the hero canvas */}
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
          className={cn(
            "relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            !reducedMotion && isFocused ? "scale-[1.02]" : "scale-100"
          )}
        >
          <Image
            src={portraitImage}
            alt="Abdul Ahad Shah — Software Engineer"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 480px"
            className="object-contain object-bottom brightness-[0.98] contrast-[1.03]"
          />
        </div>
      </div>
    </div>
  );
}
