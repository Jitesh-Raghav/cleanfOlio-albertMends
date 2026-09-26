import BlurFade from "@/components/magicui/blur-fade";
import { ScrollRevealText } from "@/components/site/scroll-reveal-text";
import { SectionHeading } from "@/components/site/section-heading";
import { SpotlightCard } from "@/components/site/spotlight-card";
import { WalkthroughDialog } from "@/components/site/walkthrough-dialog";
import { DATA } from "@/data/resume";
import { Play } from "lucide-react";
import Image from "next/image";

const TOOLBOX = new Set([
  "Java",
  "Spring Boot",
  "Kafka",
  "Microservices",
  "React",
  "Next.js",
  "TypeScript",
  "Redis",
  "Docker",
  "SQL",
  "Angular",
  "GraphQL",
]);

const card =
  "h-full rounded-[1.75rem] border border-border/70 bg-card p-5 sm:p-6";

export function AboutSection() {
  const current = DATA.work[0];
  const education = DATA.education[0];
  const toolbox = DATA.skills.filter((skill) => TOOLBOX.has(skill));

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading index="01" label="About" />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <ScrollRevealText
            text={DATA.bio}
            className="text-pretty font-display text-[1.9rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <BlurFade inView className="col-span-2">
            <WalkthroughDialog
              aria-label="Watch the portfolio walkthrough"
              className="group relative block w-full overflow-hidden rounded-[1.75rem] border border-border/70 bg-[#0d0d0f] p-5 text-left text-white sm:p-6"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-24 size-72 rounded-full bg-brand/40 blur-[80px] transition-transform duration-700 group-hover:scale-125"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]"
              />
              <div className="relative flex items-center justify-between gap-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                    Prefer a walkthrough?
                  </p>
                  <p className="mt-3 max-w-[15rem] font-display text-2xl font-medium leading-tight tracking-[-0.02em]">
                    A guided tour of the work behind the{" "}
                    <span className="font-serif italic text-brand">résumé.</span>
                  </p>
                </div>
                <span className="relative shrink-0">
                  <span className="absolute -inset-2 animate-ping rounded-full bg-brand/25 [animation-duration:2.4s]" />
                  <span className="relative block size-20 overflow-hidden rounded-full ring-2 ring-brand/70 transition-transform duration-500 group-hover:scale-105">
                    <Image src={DATA.avatarUrl} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border-2 border-[#0d0d0f] bg-brand text-white">
                    <Play className="ml-0.5 size-3.5 fill-current" />
                  </span>
                </span>
              </div>
            </WalkthroughDialog>
          </BlurFade>

          <BlurFade inView delay={0.05}>
            <SpotlightCard className={card}>
              <span className="relative block size-11 overflow-hidden rounded-xl border border-border/70 bg-white">
                <Image src={current.logoUrl} alt="" fill sizes="44px" className="object-contain p-1.5" />
              </span>
              <p className="eyebrow mt-6">Currently</p>
              <p className="mt-2 font-display text-lg font-medium leading-tight tracking-tight">
                {current.title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{current.company}</p>
            </SpotlightCard>
          </BlurFade>

          <BlurFade inView delay={0.1}>
            <SpotlightCard className={card}>
              <span className="relative block size-11 overflow-hidden rounded-xl border border-border/70 bg-white">
                <Image src={education.logoUrl} alt="" fill sizes="44px" className="object-contain p-1" />
              </span>
              <p className="eyebrow mt-6">Education</p>
              <p className="mt-2 font-display text-lg font-medium leading-tight tracking-tight">
                B.E., Electronics &amp; Telecom
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                AIT Pune · {education.start}–{education.end.slice(-2)}
              </p>
            </SpotlightCard>
          </BlurFade>

          <BlurFade inView delay={0.15} className="col-span-2">
            <SpotlightCard className={card}>
              <p className="eyebrow">Daily toolbox</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {toolbox.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border/80 bg-background/60 px-3 py-1.5 text-sm transition-colors hover:border-brand/60 hover:text-brand"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
