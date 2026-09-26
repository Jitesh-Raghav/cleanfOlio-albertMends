import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { Accent } from "@/components/site/section-heading";
import { DATA } from "@/data/resume";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Projects",
  description: "Selected projects built with Java, Spring Boot, React, and modern web technologies.",
};

export default function ProjectsPage() {
  return (
    <main className="relative isolate mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col px-5 pb-28 pt-32 sm:px-8 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 -z-10 size-[36rem] rounded-full bg-brand/15 blur-[120px]"
      />

      <BlurFade>
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to home
        </Link>
        <p className="eyebrow mt-10">
          <span className="text-brand">({String(DATA.projects.length).padStart(2, "0")})</span>&nbsp;&nbsp;Archive
        </p>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7rem)] font-medium leading-[0.92] tracking-[-0.05em]">
          Everything I&apos;ve <Accent>built.</Accent>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          A collection of products, experiments, and engineering projects.
        </p>
      </BlurFade>

      <section className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
        {DATA.projects.map((project, id) => (
          <BlurFade inView key={project.title} delay={(id % 3) * 0.06} className="h-full">
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
            />
          </BlurFade>
        ))}
      </section>
    </main>
  );
}
