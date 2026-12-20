import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { navigationItems } from "@/data/navigation";
import { profile, socialLinks } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-canvas/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-line-strong bg-surface font-display text-xs font-bold text-ink">
                {profile.monogram}
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-ink-secondary">
              Software Engineer specializing in .NET, Angular, Node.js, and
              full-stack product systems. Based in {profile.location}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-xs text-ink-secondary transition-colors hover:text-amber-accent"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-ink-muted">
            © {currentYear} {profile.name}.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.platform === "email" ? undefined : "_blank"}
                rel={link.platform === "email" ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary transition-colors hover:text-amber-accent"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
