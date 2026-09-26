import { GithubActivity } from "@/components/github-activity";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { AboutSection } from "@/components/site/about-section";
import { Certifications } from "@/components/site/certifications";
import { ContactSection } from "@/components/site/contact-section";
import { ExperienceList } from "@/components/site/experience-list";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Accent, SectionHeading } from "@/components/site/section-heading";
import { WritingList } from "@/components/site/writing-list";
import { DATA } from "@/data/resume";
import { getBlogPosts } from "@/data/blog";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL("https://jiteshraghav.vercel.app"),
  title: "Jitesh Raghav | Full Stack Dev",
  description: "I'm Jitesh, a full-stack developer who builds fast, modern web apps.",
  twitter: {
    card: "summary_large_image",
    site: "@okayjitesh",
    title: "Jitesh's Portfolio",
    description: "I'm Jitesh, a full-stack developer who builds fast, modern web apps.",
    images: ["/over.png"], // Relative works now
  },
};

const FEATURED_COUNT = 6;

function ViewAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={true}
      className="group inline-flex h-12 items-center gap-2 rounded-full border border-border pl-5 pr-1.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-foreground/[0.04]"
    >
      {children}
      <span className="flex size-9 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:-rotate-45">
        <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}

export default function Page() {
  const recentPosts = getBlogPosts()
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime()
    )
    .slice(0, 4);

  const shippedProjects = DATA.projects.filter((project) => project.dates !== "Upcoming");
  const stats = [
    ...DATA.highlights,
    { value: shippedProjects.length, suffix: "+", label: "Products and side projects shipped" },
    { value: DATA.hackathons.length, suffix: "", label: "Courses and certifications completed" },
  ];

  return (
    <main className="flex min-h-[100dvh] flex-col">
      <Hero stats={stats} />

      <section aria-label="Tech stack" className="border-y border-border/70 bg-foreground/[0.015] py-6 sm:py-8">
        <Marquee
          items={DATA.skills.filter((skill, index, all) => all.indexOf(skill) === index)}
          duration={60}
          itemClassName="font-display text-2xl font-medium tracking-[-0.03em] text-muted-foreground sm:text-4xl"
        />
      </section>

      <AboutSection />

      <section id="experience" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve <Accent>worked.</Accent>
            </>
          }
          description="From freelance builds to fintech at scale: production systems, real users, and the bugs that come with them."
        />
        <ExperienceList items={DATA.work} />
      </section>

      <section id="projects" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="03"
          label="Selected work"
          title={
            <>
              Things I&apos;ve <Accent>built.</Accent>
            </>
          }
          description="Products, experiments and tools, from AI video generators to real-time multiplayer games."
          action={
            DATA.projects.length > FEATURED_COUNT && (
              <ViewAllLink href="/projects">All {DATA.projects.length} projects</ViewAllLink>
            )
          }
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {DATA.projects.slice(0, FEATURED_COUNT).map((project, index) => {
            // Alternate wide and narrow cards so the grid reads like an editorial spread.
            const wide = index % 4 === 0 || index % 4 === 3;
            return (
              <BlurFade
                inView
                key={project.title}
                delay={(index % 2) * 0.08}
                className={cn(wide ? "lg:col-span-7" : "lg:col-span-5")}
              >
                <ProjectCard
                  href={project.href}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                  featured={wide}
                  stretch
                />
              </BlurFade>
            );
          })}
        </div>
      </section>

      <section id="open-source" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="04"
          label="Open source"
          title={
            <>
              Shipping in <Accent>public.</Accent>
            </>
          }
          description="Every square is a day of commits, reviews and pull requests."
        />
        <BlurFade inView>
          <GithubActivity />
        </BlurFade>
      </section>

      <section id="writing" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="05"
          label="Writing"
          title={
            <>
              Engineering <Accent>notes.</Accent>
            </>
          }
          description="Backend, distributed systems, AI, Java and system design, written down as I learn them."
          action={<ViewAllLink href="/blog">Read all notes</ViewAllLink>}
        />
        <WritingList posts={recentPosts} />
      </section>

      <section id="certifications" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          index="06"
          label="Learning"
          title={
            <>
              Never really done <Accent>learning.</Accent>
            </>
          }
          description="Always picking up something new. Keeps things interesting."
        />
        <Certifications items={DATA.hackathons} />
      </section>

      <ContactSection />
    </main>
  );
}
