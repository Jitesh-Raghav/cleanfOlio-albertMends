import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { GithubActivity } from "@/components/github-activity";
import AntiMetalButton from "@/components/ui/anti-metal-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import ProfileCard from "@/components/ui/profile-card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { getBlogPosts } from "@/data/blog";

import { Video } from "lucide-react";
import Image from "next/image";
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

 const loomEmbedUrl = DATA.loomUrl.replace(
    "https://www.loom.com/share/",
    "https://www.loom.com/embed/"
  );

  return (

     

    <main className="flex flex-col min-h-[100dvh] space-y-10">
      
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="flex flex-row items-start gap-3 sm:gap-5 sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col space-y-1.5">
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                <BlurFadeText
                  as="h1"
                  delay={BLUR_FADE_DELAY}
                  className="min-w-0 text-2xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                  yOffset={8}
                  text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
                />
                <BlurFade
                  delay={BLUR_FADE_DELAY}
                  yOffset={8}
                  className="shrink-0"
                >
                  <Image
                    src="/Twitter_Verified_Badge.svg.webp"
                    alt="Verified account"
                    width={40}
                    height={40}
                    className="size-5 shrink-0 object-contain sm:size-10 xl:size-12"
                  />
                </BlurFade>
              </div>
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="shrink-0">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    aria-label="View story"
                    className="shrink-0 cursor-pointer rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-700 p-[3px]"
                  >
                    <Avatar className="size-24 border-2 border-background sm:size-28">
                      <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                      <AvatarFallback>{DATA.initials}</AvatarFallback>
                    </Avatar>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="left" sideOffset={8}>
                  <p>View story</p>
                </TooltipContent>
              </Tooltip>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <BlurFade inView delay={BLUR_FADE_DELAY}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade inView delay={BLUR_FADE_DELAY * 2}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="walkthrough" className="pt-2">
        <BlurFade inView delay={BLUR_FADE_DELAY}>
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

            <div className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-black/5">
              <div className="relative aspect-video w-full">
                {/* Loom owns playback inside this cross-origin iframe; speed and caption style must also be configured in Loom. */}
                <iframe
                  src={`${loomEmbedUrl}?hide_owner=true&hide_share=true&hide_title=true&cc_load_policy=1&speed=2`}
                  title="Portfolio walkthrough video"
                  allow="fullscreen; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade inView delay={BLUR_FADE_DELAY}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Work Experience</h2>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-500 dark:text-emerald-300">
                <span className="size-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                Open for work
              </span>
            </div>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              inView
              key={work.company}
              delay={BLUR_FADE_DELAY * 2 + id * 0.05}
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
          <BlurFade inView delay={BLUR_FADE_DELAY}>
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
                inView
                key={project.title}
                delay={BLUR_FADE_DELAY * 2 + id * 0.05}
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
                  autoplay={true}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
          {DATA.projects.length > 6 && (
            <div className="flex justify-center">
              <Link
                href="/projects"
                prefetch={true}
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
          <BlurFade inView delay={BLUR_FADE_DELAY}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade
                inView
                key={skill}
                delay={BLUR_FADE_DELAY * 2 + Math.min(id, 8) * 0.03}
              >
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <BlurFade inView delay={BLUR_FADE_DELAY}>
        <GithubActivity />
      </BlurFade>
       <section id="blog-cta" className="space-y-5">
        <BlurFade inView delay={BLUR_FADE_DELAY}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                I write here
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tighter sm:text-5xl">
                Engineering Notes
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Backend, distributed systems, AI, Java, and system design.
              </p>
            </div>
            <Link
              href="/blog"
              prefetch={true}
              className="shrink-0 text-sm font-medium underline-offset-4 hover:underline"
            >
              View all <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </BlurFade>
        <div className="grid gap-3 sm:grid-cols-3">
          {recentPosts.map((post, id) => (
            <BlurFade
              inView
              key={post.slug}
              delay={BLUR_FADE_DELAY * 2 + id * 0.05}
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
          <BlurFade inView delay={BLUR_FADE_DELAY}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              inView
              key={education.school}
              delay={BLUR_FADE_DELAY * 2 + id * 0.05}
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
          <BlurFade inView delay={BLUR_FADE_DELAY}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  Certifications
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                 Never really done learning
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Always picking up something new. Keeps things interesting. </p>
              </div>
            </div>
          </BlurFade>
          <BlurFade inView delay={BLUR_FADE_DELAY * 2}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.slice(0, 4).map((project, id) => (
                <BlurFade
                  inView
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 2 + id * 0.05}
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
                    inView
                    key={certification.title + certification.dates}
                    delay={BLUR_FADE_DELAY + id * 0.05}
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
          <BlurFade inView delay={BLUR_FADE_DELAY}>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2> 
             <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
  Want to chat? HMU on{" "}
  <Link
    href={DATA.contact.social.X.url}
     target="_blank"
    aria-label="Visit my Twitter profile"
    className="group/twitter inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 align-middle font-semibold text-blue-600 transition-all hover:-translate-y-0.5 hover:border-blue-500/70 hover:bg-blue-500/20 hover:shadow-sm dark:text-blue-300"
  >
    Twitter
    <Image
      src="/newx.png"
      alt=""
      width={20}
      height={20}
      className="size-5 rounded object-cover transition-transform group-hover/twitter:scale-110"
    />
  </Link>{" "}
  and I&apos;ll get back to you when I can. More ways to reach me →{" "}
  <Link
    href="https://linktr.ee/Jitessh"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit my Linktree"
    className="group/linktree inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-0.5 align-middle font-semibold text-emerald-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/70 hover:bg-emerald-500/20 hover:shadow-sm dark:text-emerald-300"
  >
    Linktree
    <Image
      src="/unnamed.webp"
      alt=""
      width={20}
      height={20}
      className="size-5 rounded object-cover transition-transform group-hover/linktree:scale-110"
    />
  </Link>
  </p>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="card" className="pb-12">
        <BlurFade inView delay={BLUR_FADE_DELAY}>
          <ProfileCard
            name={DATA.name}
            role={`Engineering @ ${DATA.work[0].company}`}
            email={DATA.contact.email}
            avatarSrc={DATA.avatarUrl}
            statusText="Available for work"
            glowText="Currently building & writing"
          />
        </BlurFade>
      </section>
    </main>
    
  );
}
