"use client";

import { Magnetic } from "@/components/site/magnetic";
import { Accent, SectionHeading } from "@/components/site/section-heading";
import ProfileCard from "@/components/ui/profile-card";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const SOCIALS = [
  { label: "X / Twitter", handle: "@okayjitesh", href: DATA.contact.social.X.url },
  { label: "LinkedIn", handle: "Jitesh Raghav", href: DATA.contact.social.LinkedIn.url },
  { label: "GitHub", handle: "Jitesh-Raghav", href: DATA.contact.social.GitHub.url },
  { label: "Linktree", handle: "Everything else", href: "https://linktr.ee/Jitessh" },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = DATA.contact.email;

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the mailto button still works.
    }
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 size-[60rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand/20 blur-[140px]"
      />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-32">
        <SectionHeading index="07" label="Contact" className="mb-8 sm:mb-10" />

        <BlurFade inView>
          <h2 className="text-balance font-display text-[clamp(3rem,9.5vw,8.25rem)] font-medium leading-[0.9] tracking-[-0.055em]">
            Let&apos;s build something <Accent>remarkable.</Accent>
          </h2>
        </BlurFade>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <BlurFade inView delay={0.1} className="lg:col-span-6">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Open to full-time roles and interesting freelance work. Drop a line and I&apos;ll
              get back to you as soon as I can.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-brand pl-6 pr-2 text-[15px] font-medium text-brand-foreground shadow-[0_20px_60px_-20px_hsl(var(--brand)/0.8)] transition-transform active:scale-[0.98]"
                >
                  Start a conversation
                  <span className="flex size-10 items-center justify-center rounded-full bg-black/15">
                    <Mail className="size-4 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                  </span>
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${email}`}
                className="inline-flex h-14 items-center gap-3 rounded-full border border-border bg-background/40 px-5 text-sm backdrop-blur transition-colors hover:border-foreground/30"
              >
                {copied ? (
                  <Check className="size-4 text-emerald-500" />
                ) : (
                  <Copy className="size-4 text-muted-foreground" />
                )}
                <span className="font-mono text-xs sm:text-sm">{copied ? "Copied to clipboard" : email}</span>
              </button>
            </div>

            <ul className="mt-14 border-t border-border/70">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-border/70 py-5"
                  >
                    <span className="font-display text-2xl font-medium tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2 group-hover:text-brand">
                      {social.label}
                    </span>
                    <span className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="hidden sm:inline">{social.handle}</span>
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </BlurFade>

          <BlurFade inView delay={0.2} className="pb-10 lg:col-span-5 lg:col-start-8">
            <ProfileCard
              name={DATA.name}
              role={`Engineering @ ${DATA.work[0].company}`}
              email={email}
              avatarSrc={DATA.avatarUrl}
              statusText="Available for work"
              glowText="Currently building & writing"
            />
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
