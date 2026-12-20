"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type GridPulse = {
  id: string;
  axis: "x" | "y";
  offset: string;
  tone: "amber" | "tech";
  duration: number;
  delay: number;
};

const GRID_PULSES: GridPulse[] = [
  { id: "h-1", axis: "x", offset: "18%", tone: "amber", duration: 9.5, delay: 0.4 },
  { id: "h-2", axis: "x", offset: "48%", tone: "tech", duration: 12, delay: 3.2 },
  { id: "h-3", axis: "x", offset: "79%", tone: "amber", duration: 10.5, delay: 6.1 },
  { id: "v-1", axis: "y", offset: "16%", tone: "tech", duration: 11, delay: 1.5 },
  { id: "v-2", axis: "y", offset: "52%", tone: "amber", duration: 13.5, delay: 4.8 },
  { id: "v-3", axis: "y", offset: "84%", tone: "tech", duration: 10, delay: 2.2 },
];

const COORDINATE_NODES = [
  { id: "node-nw", top: "18%", left: "16%", tone: "amber" as const, delay: 0 },
  { id: "node-ne", top: "28%", left: "84%", tone: "tech" as const, delay: 1.4 },
  { id: "node-mid", top: "54%", left: "52%", tone: "amber" as const, delay: 2.8 },
  { id: "node-sw", top: "79%", left: "16%", tone: "tech" as const, delay: 0.9 },
  { id: "node-se", top: "76%", left: "84%", tone: "amber" as const, delay: 2.1 },
];

/**
 * Global theme-adaptive architectural background layer.
 * Combines the 72px blueprint grid, pointer-tracked atmospheric illumination,
 * scroll-linked ambient depth washes, and traveling data-bus signal pulses.
 */
export function AmbientBackground() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbAmberY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const orbTechY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.4 });

  const pointerSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, var(--ambient-spotlight), var(--ambient-spotlight-tech) 42%, transparent 74%)`;

  useEffect(() => {
    if (reducedMotion) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarsePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    const handlePointerLeave = () => {
      pointerX.set(-600);
      pointerY.set(-600);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [pointerX, pointerY, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Base 72px Architectural Blueprint Grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-90" />

      {/* Interactive Cursor Atmospheric Spotlight (Desktop Pointer) */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 hidden md:block"
          style={{ background: pointerSpotlight }}
        />
      )}

      {/* Drifting + Scroll-Parallax Atmospheric Gradient Washes */}
      <motion.div
        style={reducedMotion ? undefined : { y: orbAmberY }}
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 36, -18, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl sm:h-[540px] sm:w-[540px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-amber) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <motion.div
        style={reducedMotion ? undefined : { y: orbTechY }}
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, -32, 24, 0],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-12%] left-[-10%] h-[400px] w-[400px] rounded-full blur-3xl sm:h-[520px] sm:w-[520px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-orb-tech) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Slow Rotating Architectural Orbital Ring (Subtle Geometry Anchor) */}
      {!reducedMotion && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute top-[14%] right-[6%] hidden h-[340px] w-[340px] rounded-full border border-dashed border-line opacity-55 lg:block"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-accent/45" />
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-steel-accent/45" />
        </motion.div>
      )}

      {/* Traveling Data-Bus Signal Conduits */}
      {!reducedMotion &&
        GRID_PULSES.map((pulse) => {
          const beamColor =
            pulse.tone === "amber"
              ? "var(--ambient-beam-amber)"
              : "var(--ambient-beam-tech)";

          if (pulse.axis === "x") {
            return (
              <div
                key={pulse.id}
                style={{ top: pulse.offset }}
                className="absolute right-0 left-0 h-px overflow-hidden bg-line/40"
              >
                <motion.div
                  initial={{ x: "-20vw", opacity: 0 }}
                  animate={{
                    x: ["-20vw", "115vw"],
                    opacity: [0, 0.85, 0.85, 0],
                  }}
                  transition={{
                    duration: pulse.duration,
                    repeat: Infinity,
                    repeatDelay: 3.5,
                    delay: pulse.delay,
                    ease: "linear",
                  }}
                  className="h-full w-36"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
                  }}
                />
              </div>
            );
          }

          return (
            <div
              key={pulse.id}
              style={{ left: pulse.offset }}
              className="absolute top-0 bottom-0 w-px overflow-hidden bg-line/35"
            >
              <motion.div
                initial={{ y: "-20vh", opacity: 0 }}
                animate={{
                  y: ["-20vh", "115vh"],
                  opacity: [0, 0.8, 0.8, 0],
                }}
                transition={{
                  duration: pulse.duration,
                  repeat: Infinity,
                  repeatDelay: 4,
                  delay: pulse.delay,
                  ease: "linear",
                }}
                className="h-32 w-full"
                style={{
                  background: `linear-gradient(180deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
                }}
              />
            </div>
          );
        })}

      {/* Sparse Breathing Coordinate Nodes */}
      {!reducedMotion &&
        COORDINATE_NODES.map((node) => (
          <motion.div
            key={node.id}
            style={{ top: node.top, left: node.left }}
            animate={{
              opacity: [0.22, 0.72, 0.22],
              scale: [0.9, 1.2, 0.9],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              delay: node.delay,
              ease: "easeInOut",
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span
              className={
                node.tone === "amber"
                  ? "block h-1.5 w-1.5 rounded-full bg-amber-accent/65"
                  : "block h-1.5 w-1.5 rounded-full bg-steel-accent/65"
              }
            />
          </motion.div>
        ))}

      {/* Subtle Radial Vignette for Center Focus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 50%, transparent 55%, var(--bg-canvas) 100%)",
          opacity: 0.55,
        }}
      />
    </div>
  );
}
