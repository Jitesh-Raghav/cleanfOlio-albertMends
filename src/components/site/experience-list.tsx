"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Description = string | { intro: string; points: readonly string[] };

export type ExperienceItem = {
  company: string;
  title: string;
  href?: string;
  location?: string;
  logoUrl: string;
  start: string;
  end?: string;
  description?: Description;
};

interface ExperienceListProps {
  items: readonly ExperienceItem[];
}

export function ExperienceList({ items }: ExperienceListProps) {
  // The current role starts open so the most relevant detail is visible first.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul className="border-t border-border/70">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isCurrent = !item.end || item.end === "Present";
        const panelId = `experience-panel-${index}`;

        return (
          <li key={item.company}>
            <BlurFade inView delay={index * 0.05} className="border-b border-border/70">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 py-6 text-left sm:grid-cols-12 sm:gap-x-6 sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-bottom scale-y-0 rounded-2xl bg-foreground/[0.03] transition-transform duration-500 ease-out group-hover:scale-y-100 sm:-left-6 sm:-right-6"
                />

                <span className="hidden font-mono text-xs text-muted-foreground sm:col-span-1 sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="relative size-11 shrink-0 overflow-hidden rounded-xl border border-border/70 bg-white p-1 sm:hidden">
                  <Image src={item.logoUrl} alt="" fill sizes="44px" className="object-contain p-1" />
                </span>

                <span className="flex min-w-0 items-center gap-4 sm:col-span-5">
                  <span className="relative hidden size-12 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 sm:block">
                    <Image src={item.logoUrl} alt="" fill sizes="48px" className="object-contain p-1.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-3">
                      <span className="truncate font-display text-xl font-medium tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">
                        {item.company}
                      </span>
                      {isCurrent && (
                        <span className="hidden shrink-0 rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand sm:inline">
                          Now
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block truncate text-sm text-muted-foreground sm:hidden">
                      {item.title}
                    </span>
                  </span>
                </span>

                <span className="hidden text-sm text-muted-foreground sm:col-span-3 sm:block">
                  {item.title}
                </span>

                <span className="flex items-center justify-end gap-4 sm:col-span-3">
                  <span className="hidden whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground md:block">
                    {item.start} — {isCurrent ? "Now" : item.end}
                  </span>
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500",
                      isOpen
                        ? "rotate-45 border-brand bg-brand text-brand-foreground"
                        : "group-hover:border-foreground/40"
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && item.description && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-10 sm:grid-cols-12 sm:gap-x-6">
                      <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground sm:col-span-4 sm:col-start-2">
                        <p>
                          {item.start} — {item.end ?? "Present"}
                        </p>
                        {item.location && <p className="mt-1.5">{item.location}</p>}
                        {item.href && (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand"
                          >
                            Visit
                            <ArrowUpRight className="size-3" />
                          </a>
                        )}
                      </div>
                      <div className="text-pretty text-[15px] leading-relaxed text-muted-foreground sm:col-span-7">
                        {typeof item.description === "string" ? (
                          <p>{item.description}</p>
                        ) : (
                          <>
                            <p className="text-foreground">{item.description.intro}</p>
                            <ul className="mt-4 space-y-3">
                              {item.description.points.map((point) => (
                                <li key={point} className="flex gap-3">
                                  <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-brand" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </BlurFade>
          </li>
        );
      })}
    </ul>
  );
}
