import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
        <span className="text-amber-accent">{index}</span>
        <span className="h-px w-6 bg-white/15" aria-hidden="true" />
        <span className="text-ink-muted">{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
