"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const PRELOADER_SESSION_KEY = "aas_portfolio_intro_seen";
const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage access failures in strict privacy contexts
    }

    const frame = window.requestAnimationFrame(() => setVisible(true));
    const timer = window.setTimeout(() => setVisible(false), 920);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aas-preloader"
          aria-hidden="true"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: ARCHITECTURAL_EASE },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas px-6"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="flex items-baseline gap-2 font-display text-5xl font-bold tracking-[-0.06em] text-ink sm:text-6xl"
            >
              <span>{profile.monogram}</span>
              <span className="text-amber-accent">.</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ink-muted"
            >
              Systems · Architecture · Product
            </motion.p>

            <div className="mt-6 h-px w-44 overflow-hidden bg-line-strong">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
                className="h-full w-full bg-amber-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
