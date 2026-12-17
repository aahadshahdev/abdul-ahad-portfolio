"use client";

import { Database, Globe2, Lock, Warehouse } from "lucide-react";
import { useState } from "react";
import { ArchitecturalBadge } from "@/components/ui/badge";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { cn } from "@/lib/cn";

/**
 * Interactive architectural showcase schematic for FarmOS.
 * Demonstrates multi-tenant isolation, bilingual UI support, and clear
 * distinction between implemented modules and planned roadmap capabilities.
 */
export function FarmOSVisual() {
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
    <ArchitecturalFrame className="h-full bg-[#0D0F14] p-5 sm:p-6" showCorners>
      {/* Top SaaS Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center border border-amber-accent/40 bg-amber-accent/10 font-mono text-[11px] font-semibold text-amber-accent">
            F
          </span>
          <div>
            <span className="block font-display text-sm font-semibold text-ink">
              FarmOS Workspace
            </span>
            <span className="block font-mono text-[10px] text-ink-muted">
              TENANT ISOLATION · POSTGRESQL
            </span>
          </div>
        </div>

        {/* Interactive Language Preview Toggle */}
        <div
          role="group"
          aria-label="Preview FarmOS bilingual support"
          className="inline-flex border border-white/12 bg-canvas p-0.5 font-mono text-[10px]"
        >
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={cn(
              "px-2.5 py-1 transition-colors",
              locale === "en"
                ? "bg-amber-accent text-[#090A0C] font-semibold"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLocale("ur")}
            className={cn(
              "px-2.5 py-1 transition-colors",
              locale === "ur"
                ? "bg-amber-accent text-[#090A0C] font-semibold"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            اردو
          </button>
        </div>
      </div>

      {/* Multi-Tenant Security Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-steel-accent/20 bg-steel-accent/5 px-3.5 py-2.5 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-steel-accent">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          JWT + HttpOnly Refresh Cookies
        </span>
        <span className="text-ink-muted">MULTI-TENANT AUTH</span>
      </div>

      {/* Implemented Core Modules Grid */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.label}
              className="border border-white/[0.08] bg-surface/85 p-3.5 transition-colors hover:border-white/20"
            >
              <Icon className="h-4 w-4 text-amber-accent" aria-hidden="true" />
              <p className="mt-3 font-display text-sm font-medium text-ink">
                {mod.label}
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                {mod.meta}
              </p>
            </div>
          );
        })}
      </div>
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
      tone: "border-white/15 text-ink",
    },
    {
      index: "L2",
      title: "REST API & Service Orchestration",
      detail: "High-throughput API contracts, validation & scalable business logic",
      tone: "border-amber-accent/40 text-amber-accent",
    },
    {
      index: "L3",
      title: "Large-Scale Data & Persistence",
      detail: "High-volume relational data management, indexing & structured pipelines",
      tone: "border-steel-accent/35 text-steel-accent",
    },
  ];

  return (
    <ArchitecturalFrame className="h-full bg-[#0D0F14] p-5 sm:p-6" showCorners>
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
          ENTERPRISE ARCHITECTURE BLUEPRINT
        </span>
        <ArchitecturalBadge variant="steel">TAK DEVS</ArchitecturalBadge>
      </div>

      <div className="mt-5 space-y-3">
        {layers.map((layer, index) => (
          <div key={layer.index}>
            <div className={`border bg-surface/85 p-4 ${layer.tone}`}>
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
                className="mx-auto flex h-4 w-px bg-gradient-to-b from-amber-accent/60 to-steel-accent/40"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-white/[0.08] pt-3.5 font-mono text-[11px] text-ink-muted">
        Confidentiality Notice: Proprietary client endpoints and internal
        specifications are omitted.
      </div>
    </ArchitecturalFrame>
  );
}
