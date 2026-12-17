"use client";

import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { profile, socialLinks } from "@/data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.08] bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact Intro */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <SectionHeader
                index="06"
                eyebrow="Contact"
                title={`${profile.contact.headline[0]} ${profile.contact.headline[1]}`}
                description={profile.contact.description}
              />

              <div className="mt-6 inline-flex items-center gap-2 border border-white/[0.08] bg-surface/40 px-4 py-2.5 font-mono text-xs text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-amber-accent" aria-hidden="true" />
                <span>Based in {profile.location}</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Direct Email & Social Channels */}
          <div id="contact-heading" className="space-y-4 lg:col-span-7">
            <ScrollReveal delay={0.08}>
              {/* Direct Email Card with Copy + Mailto */}
              <div className="border border-white/[0.1] bg-surface/80 p-6 sm:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  DIRECT EMAIL
                </span>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 font-display text-lg font-medium text-ink transition-colors hover:text-amber-accent sm:text-xl"
                  >
                    <Mail className="h-4 w-4 text-amber-accent" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-white/12 bg-canvas px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-amber-accent/60 hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {socialLinks
                  .filter((link) => link.platform !== "email")
                  .map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-white/[0.08] bg-surface/60 px-5 py-4 transition-colors hover:border-amber-accent/50 hover:bg-surface"
                    >
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                          {link.label}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-ink">
                          {link.handle}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-accent" />
                    </a>
                  ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
