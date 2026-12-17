import { ArrowLeft } from "lucide-react";
import { ArchitecturalFrame } from "@/components/ui/architectural-frame";
import { ArchitecturalButton } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[82vh] items-center justify-center bg-canvas bg-architectural-grid px-5 pt-24 pb-16">
      <ArchitecturalFrame className="max-w-lg p-8 sm:p-10" showCorners>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-accent">
          ERR // 404
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          The page or case study you requested does not exist or has moved.
          Return to the portfolio overview to explore projects and experience.
        </p>
        <div className="mt-8">
          <ArchitecturalButton href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Portfolio</span>
          </ArchitecturalButton>
        </div>
      </ArchitecturalFrame>
    </main>
  );
}
