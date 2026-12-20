"use client";

import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GsapMagnetic } from "@/components/animations/gsap-magnetic";
import { GsapSpotlightCard } from "@/components/animations/gsap-spotlight-card";
import { SectionHeader } from "@/components/ui/section-header";
import { profile, socialLinks } from "@/data/profile";
import { GSAP_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-card]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.09,
          ease: GSAP_EASE.crisp,
          scrollTrigger: {
            trigger: "#contact-heading",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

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
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact Intro */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="06"
              eyebrow="Contact"
              title={`${profile.contact.headline[0]} ${profile.contact.headline[1]}`}
              description={profile.contact.description}
            />

            <div className="mt-6 inline-flex items-center gap-2 border border-line bg-surface/60 px-4 py-2.5 font-mono text-xs text-ink-secondary">
              <MapPin className="h-3.5 w-3.5 text-amber-accent" aria-hidden="true" />
              <span>Based in {profile.location}</span>
            </div>
          </div>

          {/* Right Direct Email & Social Channels */}
          <div id="contact-heading" className="space-y-4 lg:col-span-7">
            {/* Direct Email Card with Copy + Mailto */}
            <div data-contact-card className="will-change-transform">
              <GsapSpotlightCard className="border border-line-strong bg-surface/85 p-6 sm:p-7">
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

                  <GsapMagnetic strength={0.25}>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 border border-line-strong bg-canvas px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-amber-accent/60 hover:text-amber-accent focus-visible:outline-2 focus-visible:outline-amber-accent"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-accent" />
                          <span className="text-emerald-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </GsapMagnetic>
                </div>
              </GsapSpotlightCard>
            </div>

            {/* Social Links */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {socialLinks
                .filter((link) => link.platform !== "email")
                .map((link) => (
                  <div key={link.label} data-contact-card className="will-change-transform">
                    <GsapSpotlightCard className="border border-line bg-surface/75 transition-colors duration-200 hover:bg-surface">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between px-5 py-4"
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
                    </GsapSpotlightCard>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
