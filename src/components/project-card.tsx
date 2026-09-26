"use client";

import { SpotlightCard } from "@/components/site/spotlight-card";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  /** Larger type and media for featured slots. */
  featured?: boolean;
  /** On large screens, let the media grow so cards in a row share one height. */
  stretch?: boolean;
  className?: string;
}

const withLeadingSlash = (src: string) =>
  src.startsWith("/") || src.startsWith("http") ? src : `/${src}`;

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  featured = false,
  stretch = false,
  className,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const liveLinks = links?.filter((link) => link.href) ?? [];
  const visibleTags = tags.slice(0, 4);
  const hiddenTagCount = tags.length - visibleTags.length;

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement || !video) return;

    // Only decode video while the card is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void videoElement.play().catch(() => {
            // Autoplay can still be blocked by browser policies.
          });
        } else {
          videoElement.pause();
        }
      },
      { threshold: 0.2, rootMargin: "120px 0px" }
    );

    observer.observe(videoElement);

    return () => {
      observer.disconnect();
      videoElement.pause();
    };
  }, [video]);

  return (
    <SpotlightCard
      className={cn(
        "group flex h-full flex-col rounded-[1.75rem] border border-border/70 bg-card p-2 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_hsl(var(--brand)/0.45)]",
        className
      )}
    >
      <Link
        href={href || "#"}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        aria-label={`Open ${title}`}
        className={cn(
          "relative block aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-muted",
          stretch && "lg:aspect-auto lg:min-h-[19rem] lg:flex-1"
        )}
      >
        {/* Branded backdrop, visible until (or instead of) the media paints. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(120%_120%_at_0%_0%,hsl(var(--brand)/0.22),transparent_55%)] font-display text-4xl font-medium tracking-[-0.04em] text-foreground/15"
        >
          {title}
        </div>
        {video ? (
          <video
            ref={videoRef}
            src={withLeadingSlash(video)}
            loop
            muted
            playsInline
            preload="metadata"
            className="pointer-events-none absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : image ? (
          <Image
            src={withLeadingSlash(image)}
            alt={title}
            fill
            sizes={featured ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 380px, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : null}

        <div aria-hidden="true" className="absolute inset-0 rounded-[1.35rem] ring-1 ring-inset ring-foreground/10" />

        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
          {dates}
        </span>
        <span className="absolute right-3 top-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </Link>

      <div className={cn("flex flex-col px-3 pb-3 pt-5 sm:px-4", !stretch && "flex-1")}>
        <h3
          className={cn(
            "font-display font-medium tracking-[-0.03em]",
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          )}
        >
          {title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-auto flex flex-col gap-5 pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground"
              >
                {tag}
              </li>
            ))}
            {hiddenTagCount > 0 && (
              <li className="rounded-full px-1.5 py-1 font-mono text-[10px] text-muted-foreground">
                +{hiddenTagCount}
              </li>
            )}
          </ul>

          {liveLinks.length > 0 && (
            <div className="flex items-center gap-1.5 border-t border-border/60 pt-4">
              {liveLinks.map((link) => (
                <Link
                  key={link.type}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground/[0.06] px-3 text-xs font-medium transition-colors hover:bg-foreground hover:text-background"
                >
                  {link.icon}
                  {link.type}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
