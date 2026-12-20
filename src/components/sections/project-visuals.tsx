"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Database, Globe2, Lock, Server, Warehouse } from "lucide-react";
import { useState } from "react";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Interactive architectural showcase schematic for AgriStack.
 * Demonstrates Node.js + PostgreSQL multi-tenant isolation, bilingual UI support,
 * and direct live deployment access.
 */
export function AgriStackVisual({ liveUrl }: { liveUrl?: string }) {
  const [locale, setLocale] = useState<"en" | "ur">("en");

  const modules =
    locale === "en"
      ? [
          { label: "Shed & Flock", meta: "Daily operations", icon: Warehouse },
          { label: "Smart Farm Khata", meta: "Sales & expenses", icon: Database },
          { label: "Inventory & Procurement", meta: "Feed & supplies", icon: Globe2 },
        ]
      : [
          { label: "شیڈ اور فلاک", meta: "روزانہ فارم ریکارڈ", icon: Warehouse },
          { label: "اسمارٹ فارم کھاتہ", meta: "آمدنی و اخراجات", icon: Database },
          { label: "اسٹاک اور خریداری", meta: "فیڈ اور سپلائی", icon: Globe2 },
        ];

  return (
    <ArchitecturalFrame className="h-full bg-inset p-5 sm:p-6" showCorners>
      {/* Top SaaS Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center border border-amber-accent/45 bg-amber-accent/10 font-mono text-[11px] font-semibold text-amber-accent">
            A
          </span>
          <div>
            <span className="block font-display text-sm font-semibold text-ink">
              AgriStack Workspace
            </span>
            <span className="block font-mono text-[10px] text-ink-muted">
              NODE.JS · POSTGRESQL · MULTI-TENANT
            </span>
          </div>
        </div>

        {/* Interactive Language Preview Toggle */}
        <div
          role="group"
          aria-label="Preview AgriStack bilingual support"
          className="inline-flex border border-line-strong bg-canvas p-0.5 font-mono text-[10px]"
        >
          {(
            [
              { id: "en", label: "EN" },
              { id: "ur", label: "اردو" },
            ] as const
          ).map((option) => {
            const active = locale === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setLocale(option.id)}
                className={cn(
                  "relative px-2.5 py-1 transition-colors",
                  active ? "font-semibold text-amber-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="agristack-locale-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-amber-accent"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-Tenant Security & Node.js Runtime Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-steel-accent/25 bg-steel-accent/5 px-3.5 py-2.5 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-steel-accent">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          JWT + HttpOnly Refresh Cookies
        </span>
        <span className="inline-flex items-center gap-1.5 text-ink-muted">
          <Server className="h-3 w-3 text-amber-accent" aria-hidden="true" />
          NODE.JS + EXPRESS API
        </span>
      </div>

      {/* Implemented Core Modules Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={locale}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.label}
                className="group border border-line bg-surface/90 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-accent/45"
              >
                <Icon
                  className="h-4 w-4 text-amber-accent transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <p className="mt-3 font-display text-sm font-medium text-ink">
                  {mod.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {mod.meta}
                </p>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Live Deployment Bar */}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex items-center justify-between gap-3 border border-line bg-surface/65 px-3.5 py-2.5 font-mono text-[11px] transition-colors hover:border-amber-accent/55 hover:bg-surface"
        >
          <span className="inline-flex items-center gap-2 text-ink-secondary group-hover:text-ink">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-65" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-accent" />
            </span>
            <span>LIVE DEPLOYMENT</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-accent">
            <span>agri-stack.vercel.app</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      )}
    </ArchitecturalFrame>
  );
}

/**
 * Architectural system schematic for enterprise-level systems and large-scale data engineering.
 */
export function EnterpriseSystemsVisual() {
  const layers = [
    {
      index: "L1",
      title: "Enterprise Frontend Modules",
      detail: "Data-dense views, dynamic filtering, role-aware interfaces & complex workflows",
      tone: "border-line-strong text-ink",
    },
    {
      index: "L2",
      title: "REST API & Service Orchestration",
      detail: "High-throughput API contracts, validation & scalable business logic",
      tone: "border-amber-accent/45 text-amber-accent",
    },
    {
      index: "L3",
      title: "Large-Scale Data & Persistence",
      detail: "High-volume relational data management, indexing & structured pipelines",
      tone: "border-steel-accent/40 text-steel-accent",
    },
  ];

  return (
    <ArchitecturalFrame className="h-full bg-inset p-5 sm:p-6" showCorners>
      <div className="flex items-center justify-between border-b border-line pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
          ENTERPRISE ARCHITECTURE BLUEPRINT
        </span>
        <ArchitecturalBadge variant="steel">TAK DEVS</ArchitecturalBadge>
      </div>

      <div className="mt-5 space-y-2.5">
        {layers.map((layer, index) => (
          <div key={layer.index}>
            <div
              className={cn(
                "border bg-surface/90 p-4 transition-all duration-200 hover:-translate-y-0.5",
                layer.tone
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-ink">
                  {layer.title}
                </span>
                <span className="font-mono text-[11px]">{layer.index}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {layer.detail}
              </p>
            </div>
            {index < layers.length - 1 && (
              <div
                aria-hidden="true"
                className="relative mx-auto flex h-5 w-px justify-center overflow-hidden bg-gradient-to-b from-amber-accent/60 to-steel-accent/45"
              >
                <motion.span
                  animate={{ y: [-4, 20] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: index * 0.45,
                    ease: "linear",
                  }}
                  className="h-1.5 w-1.5 rounded-full bg-amber-accent"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-line pt-3.5 font-mono text-[11px] text-ink-muted">
        Confidentiality Notice: Proprietary client endpoints and internal
        specifications are omitted.
      </div>
    </ArchitecturalFrame>
  );
}
