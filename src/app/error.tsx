"use client";

import { RefreshCw } from "lucide-react";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { ArchitecturalButton } from "@/components/ui/button";

export default function GlobalErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-canvas px-5 pt-24 pb-16">
      <ArchitecturalFrame className="max-w-lg p-8 sm:p-10" showCorners>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-accent">
          SYS // RECOVERY
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
          Something unexpected occurred
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          An unexpected rendering error interrupted this view. You can retry
          rendering the section or return to the main portfolio.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ArchitecturalButton onClick={reset} variant="primary" size="md">
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </ArchitecturalButton>
          <ArchitecturalButton href="/" variant="secondary" size="md">
            <span>Go Home</span>
          </ArchitecturalButton>
        </div>
      </ArchitecturalFrame>
    </main>
  );
}
