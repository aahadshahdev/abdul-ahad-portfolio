"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigationItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("/#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "experience", "work", "skills", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`/#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#090A0C]/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram */}
          <Link
            href="/#home"
            aria-label={`${profile.name} — Home`}
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-accent"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-white/15 bg-surface font-display text-sm font-bold tracking-tight text-ink transition-colors group-hover:border-amber-accent/60">
              {profile.monogram}
              <span
                aria-hidden="true"
                className="absolute -top-px -right-px h-1.5 w-1.5 bg-amber-accent"
              />
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="font-display text-sm font-medium tracking-tight text-ink">
                {profile.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                .NET · Angular · Full-Stack
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {navigationItems.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-accent",
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px] transition-colors",
                      isActive
                        ? "text-amber-accent"
                        : "text-ink-muted group-hover:text-amber-accent"
                    )}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-1 left-3 h-px bg-amber-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="hidden items-center gap-1.5 border border-white/15 bg-surface px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-amber-accent/60 hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent md:inline-flex"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="flex h-10 w-10 items-center justify-center border border-white/15 bg-surface text-ink transition-colors hover:border-amber-accent/60 focus-visible:outline-2 focus-visible:outline-amber-accent lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
