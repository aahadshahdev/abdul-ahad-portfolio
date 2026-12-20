"use client";

import { useCallback, useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const GLYPHS = "01/#_+-[]*<>ABCDEFGHIJKLMNOPQRSTUVWXYZ";

type GsapScrambleTextProps = {
  text: string;
  className?: string;
  duration?: number;
  triggerOnView?: boolean;
  delay?: number;
};

/**
 * Architectural monospace character-decode effect triggered by GSAP ScrollTrigger.
 */
export function GsapScrambleText({
  text,
  className,
  duration = 0.65,
  triggerOnView = true,
  delay = 0,
}: GsapScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const runScramble = useCallback(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    tweenRef.current?.kill();

    const progress = { value: 0 };
    const total = text.length;

    tweenRef.current = gsap.to(progress, {
      value: 1,
      duration,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        const revealed = Math.floor(progress.value * total);
        let output = "";
        for (let i = 0; i < total; i++) {
          const ch = text[i];
          if (ch === " " || ch === "/" || ch === "·" || ch === "—") {
            output += ch;
          } else if (i < revealed) {
            output += ch;
          } else {
            const idx = Math.floor((progress.value * 47 + i * 7) % GLYPHS.length);
            output += GLYPHS[idx];
          }
        }
        el.textContent = output;
      },
      onComplete: () => {
        el.textContent = text;
      },
    });
  }, [delay, duration, text]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !triggerOnView || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: runScramble,
      });
    }, el);

    return () => {
      tweenRef.current?.kill();
      ctx.revert();
    };
  }, [runScramble, triggerOnView]);

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={cn("inline-block", className)}
    >
      {text}
    </span>
  );
}
