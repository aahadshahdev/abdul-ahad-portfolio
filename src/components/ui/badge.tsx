import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "amber" | "steel" | "planned" | "emerald";

const variantStyles: Record<BadgeVariant, string> = {
  default: "border-white/12 bg-surface-hover/80 text-ink-secondary",
  amber: "border-amber-accent/35 bg-amber-accent/10 text-amber-accent",
  steel: "border-steel-accent/30 bg-steel-accent/10 text-steel-accent",
  planned: "border-dashed border-amber-accent/40 bg-amber-accent/5 text-amber-accent/90",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};

type ArchitecturalBadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export function ArchitecturalBadge({
  children,
  variant = "default",
  className,
}: ArchitecturalBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
