"use client";

import { CountUp } from "@/components/site/count-up";
import { Magnetic } from "@/components/site/magnetic";
import { WalkthroughDialog } from "@/components/site/walkthrough-dialog";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EASE = [0.22, 1, 0.36, 1] as const;

type Stat = { value: number; suffix: string; label: string };

interface HeroProps {
  stats: Stat[];
}

/** One line of the headline, rising out of a mask. */
function Line({
  children,
  index,
  className,
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
      <motion.span
        className={cn("flex flex-wrap items-center gap-x-[0.22em]", className)}
        initial={reduceMotion ? false : { y: "105%", rotate: 2 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 1.1, delay: 0.15 + index * 0.09, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function RotatingBadge() {
  const text = "Open to work ✦ Based in India ✦ Open to work ✦ Based in India ✦ ";

  return (
    <Link
      href="#contact"
      aria-label="Get in touch"
      className="group relative flex size-32 shrink-0 items-center justify-center sm:size-36"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text className="fill-muted-foreground font-mono text-[7.4px] uppercase tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="flex size-14 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-[0_10px_40px_-8px_hsl(var(--brand)/0.7)] transition-transform duration-500 group-hover:scale-110 sm:size-16">
        <ArrowDownRight className="size-6 transition-transform duration-500 group-hover:-rotate-45" />
      </span>
    </Link>
  );
}

export function Hero({ stats }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, hsl(var(--brand) / 0.12), transparent 60%)`;

  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
    >
      {/* Lighting: grid, drifting aurora, and a glow that trails the cursor. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -right-[10%] -top-[20%] size-[46rem] animate-aurora rounded-full bg-brand/25 blur-[120px] dark:bg-brand/20" />
        <div className="absolute -left-[15%] top-[30%] size-[34rem] animate-aurora rounded-full bg-rose-500/15 blur-[120px] [animation-delay:-8s] dark:bg-fuchsia-600/10" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-10 pt-32 sm:px-8 sm:pb-14 sm:pt-40">
        <motion.div
          {...fade(0)}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10"
        >
          <p className="eyebrow">
            {DATA.name} <span className="text-brand">—</span> Full-stack engineer
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            Available for new roles
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(2.5rem,11.4vw,8.75rem)] font-medium leading-[0.92] tracking-[-0.055em]">
          <span className="sr-only">
            {DATA.name}: engineering scalable systems and AI products.
          </span>
          <span aria-hidden="true">
            <Line index={0}>
              Engineering
              <motion.span
                className="relative inline-block h-[0.78em] w-[1.7em] overflow-hidden rounded-full bg-brand align-middle ring-1 ring-foreground/10"
                initial={reduceMotion ? false : { width: 0, opacity: 0 }}
                animate={{ width: "1.7em", opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.7, ease: EASE }}
              >
                <Image
                  src={DATA.avatarUrl}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 240px, 30vw"
                  className="object-cover object-[50%_30%]"
                />
              </motion.span>
            </Line>
            <Line index={1}>
              <span className="text-brand-gradient pr-[0.06em] font-serif font-normal italic tracking-[-0.02em]">
                scalable
              </span>
              systems
            </Line>
            <Line index={2}>
              <span className="text-muted-foreground/70">&amp;</span>
              <span className="pr-[0.06em] font-serif font-normal italic tracking-[-0.02em]">AI</span>
              products.
            </Line>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <motion.div {...fade(0.55)} className="lg:col-span-7">
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {DATA.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link
                  href="#projects"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-foreground pl-6 pr-2 text-[15px] font-medium text-background shadow-[0_20px_50px_-20px_hsl(var(--foreground)/0.5)] transition-transform active:scale-[0.98]"
                >
                  Explore my work
                  <span className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-brand text-brand-foreground">
                    <ArrowRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" />
                  </span>
                </Link>
              </Magnetic>
              <WalkthroughDialog className="group inline-flex h-14 items-center gap-3 rounded-full border border-border bg-background/40 pl-2 pr-6 text-[15px] font-medium backdrop-blur transition-colors hover:border-foreground/30 hover:bg-foreground/[0.04]">
                <span className="relative flex size-10 items-center justify-center rounded-full bg-foreground/[0.06]">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand/20 [animation-duration:2.4s]" />
                  <Play className="ml-0.5 size-3.5 fill-current" />
                </span>
                Watch walkthrough
              </WalkthroughDialog>
            </div>
          </motion.div>

          <motion.div {...fade(0.7)} className="hidden justify-end lg:col-span-5 lg:flex">
            <RotatingBadge />
          </motion.div>
        </div>

        <motion.dl
          {...fade(0.85)}
          className="mt-14 grid grid-cols-2 border-t border-border/70 sm:mt-20 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col gap-2 py-6 pr-4 sm:py-8",
                index % 2 === 1 && "border-l border-border/70 pl-4 sm:pl-6",
                index >= 2 && "border-t border-border/70 lg:border-t-0",
                index === 2 && "lg:border-l lg:pl-6"
              )}
            >
              <dt className="order-2 max-w-[16rem] text-xs leading-snug text-muted-foreground sm:text-sm">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
