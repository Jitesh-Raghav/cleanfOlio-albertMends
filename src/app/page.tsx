import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { GithubActivity } from "@/components/github-activity";
import AntiMetalButton from "@/components/ui/anti-metal-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { getBlogPosts } from "@/data/blog";

import { Video } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;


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



export default function Page() {
  const recentPosts = getBlogPosts()
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime()
    )
    .slice(0, 3);

  return (

     

    <main className="flex flex-col min-h-[100dvh] space-y-10">
      
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="walkthrough" className="pt-2">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="mx-auto max-w-4xl rounded-xl border border-border/40 bg-transparent py-1 sm:px-2 sm:py-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5 text-left">
                {/* <Video aria-hidden="true" className="mt-0.5 size-[15px] shrink-0 text-muted-foreground" /> */}
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    Prefer a walkthrough?
                  </p>
                  <p className="mt-1 max-w-2xl text-[15px] leading-6 text-foreground sm:text-[16px]">
                    Let me walk you through the work behind the résumé
                  </p>
                </div>
              </div>

              <AntiMetalButton
                href={DATA.loomUrl}
                label="Watch on Loom"
                accentFrom="#ff9d5c"
                accentTo="#f97316"
                dotColor="#1f1f1f"
                className="shrink-0 !w-40"
              />
            </div>
          </div>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  My Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I&apos;ve worked on a variety of projects, from simple
                  websites to complex web applications. Here are a few of my
                  favorites.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.slice(0, 6).map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  key={project.title}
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
          </div>
          {DATA.projects.length > 6 && (
            <div className="flex justify-center">
              <Link
                href="/projects"
                className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                View more projects
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <BlurFade delay={BLUR_FADE_DELAY * 13}>
        <GithubActivity />
      </BlurFade>
       <section id="blog-cta" className="space-y-5">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                I write here
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">
                Engineering Notes
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Backend, distributed systems, AI, Java, and system design.
              </p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-sm font-medium underline-offset-4 hover:underline"
            >
              View all <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </BlurFade>
        <div className="grid gap-3 sm:grid-cols-3">
          {recentPosts.map((post, id) => (
            <BlurFade
              key={post.slug}
              delay={BLUR_FADE_DELAY * 10 + id * 0.05}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-lg border border-border/60 p-4 transition-colors hover:border-border hover:bg-accent/20"
              >
                <p className="text-xs text-muted-foreground">
                  {post.metadata.publishedAt}
                </p>
                <h3 className="mt-2 line-clamp-3 font-semibold tracking-tight">
                  {post.metadata.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                  {post.metadata.summary}
                </p>
                <span className="mt-auto pt-4 text-sm font-medium">
                  Read note <span className="transition-transform group-hover:translate-x-1">-&gt;</span>
                </span>
              </Link>
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="hackathons">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  Certifications
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  I love skilling up 
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                I am passionate about skill enhancement and constantly seek to learn new technologies. I have completed numerous certifications in Java, Spring Boot, React, and JavaScript, demonstrating my commitment to staying current in the fast-evolving tech landscape. Some of them are listed below.
                </p>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.slice(0, 4).map((project, id) => (
                <BlurFade
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <HackathonCard
                    title={project.title}
                    description={project.description}
                    location={project.location}
                    dates={project.dates}
                    image={project.image}
              
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
          {DATA.hackathons.length > 4 && (
            <details className="group">
              <summary className="mx-auto w-fit cursor-pointer list-none rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">View more certifications</span>
                <span className="hidden group-open:inline">Show fewer certifications</span>
              </summary>
              <ul className="mt-4 ml-4 divide-y divide-dashed border-l">
                {DATA.hackathons.slice(4).map((certification, id) => (
                  <BlurFade
                    key={certification.title + certification.dates}
                    delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                  >
                    <HackathonCard
                      title={certification.title}
                      description={certification.description}
                      location={certification.location}
                      dates={certification.dates}
                      image={certification.image}
                      links={"links" in certification ? certification.links : undefined}
                    />
                  </BlurFade>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Want to chat? Just shoot me a dm{" "}
                <Link
                  href={DATA.contact.social.X.url}
                  className="text-blue-500 hover:underline"
                >
                  with a direct question on twitter
                </Link>{" "}
                and I&apos;ll respond whenever I can. I will ignore all
                soliciting.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
    
  );
}
