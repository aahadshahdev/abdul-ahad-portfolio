import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ArchitecturalFrameProps = {
  children: ReactNode;
  className?: string;
  showCorners?: boolean;
};

/**
 * Editorial frame with 1px structural hairline border and optional precision corner ticks.
 */
export function ArchitecturalFrame({
  children,
  className,
  showCorners = true,
}: ArchitecturalFrameProps) {
  return (
    <div
      className={cn(
        "relative border border-white/10 bg-surface/75 backdrop-blur-sm",
        className
      )}
    >
      {showCorners && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-amber-accent/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-amber-accent/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-amber-accent/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-amber-accent/70"
          />
        </>
      )}
      {children}
    </div>
  );
}
