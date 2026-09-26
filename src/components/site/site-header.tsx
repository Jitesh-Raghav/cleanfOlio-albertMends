"use client";

import { useZoneTime } from "@/components/site/use-zone-time";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/blog", label: "Writing" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const time = useZoneTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[950] px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border px-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
          scrolled
            ? "border-border/70 bg-background/70 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        )}
      >
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          aria-label={`${DATA.name}, home`}
        >
          <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-brand ring-1 ring-border">
            <Image
              src={DATA.avatarUrl}
              alt=""
              fill
              sizes="36px"
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[15px] font-semibold tracking-tight">
              {DATA.name}
            </span>
            <span className="mt-1 hidden truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground min-[380px]:block">
              Software Engineer
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center md:flex"
          onPointerLeave={() => setHovered(null)}
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onPointerEnter={() => setHovered(link.href)}
              className="relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {hovered === link.href && (
                <motion.span
                  layoutId="header-hover"
                  className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <span
            className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground lg:inline-flex"
            suppressHydrationWarning
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            {time ? `${time} IST` : "IST"}
          </span>
          <Link
            href="/#contact"
            className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-foreground pl-4 pr-3 text-sm font-medium text-background transition-transform active:scale-[0.97]"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
