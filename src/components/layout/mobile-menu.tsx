"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navigationItems } from "@/data/navigation";
import { profile, socialLinks } from "@/data/profile";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas/98 px-6 py-6 backdrop-blur-xl md:hidden"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-line pb-5">
            <Link
              href="/#home"
              onClick={onClose}
              className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-amber-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center border border-amber-accent/50 bg-surface font-display text-sm font-bold tracking-tight text-ink">
                {profile.monogram}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-secondary">
                Navigation
              </span>
            </Link>

            <div className="flex items-center gap-2.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center border border-line-strong bg-surface text-ink transition-colors hover:border-amber-accent/60 focus-visible:outline-2 focus-visible:outline-amber-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Indexed Editorial Links */}
          <nav aria-label="Mobile links" className="my-auto py-8">
            <ul className="space-y-3">
              {navigationItems.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 * idx,
                    ease: ARCHITECTURAL_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between border-b border-line py-3.5 transition-colors hover:border-amber-accent/40"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-amber-accent">
                        {item.index}
                      </span>
                      <span className="font-display text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-amber-accent">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-accent" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Drawer Footer */}
          <div className="border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {profile.location} · {profile.email}
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={link.platform === "email" ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-amber-accent"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
