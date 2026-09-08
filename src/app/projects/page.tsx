import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export const metadata = {
  title: "Projects",
  description: "Selected projects built with Java, Spring Boot, React, and modern web technologies.",
};

export default function ProjectsPage() {
  return (
    <main className="flex min-h-[100dvh] flex-col space-y-10">
      <section className="space-y-4">
        <Link
          href="/"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          Back to home
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All projects</h1>
          <p className="mt-2 text-muted-foreground">
            A collection of products, experiments, and engineering projects.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATA.projects.map((project, id) => (
          <BlurFade
            inView
            key={project.title}
            delay={BLUR_FADE_DELAY + Math.min(id, 3) * 0.05}
          >
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              autoplay={false}
              links={project.links}
            />
          </BlurFade>
        ))}
      </section>
    </main>
  );
}