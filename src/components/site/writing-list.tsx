import BlurFade from "@/components/magicui/blur-fade";
import type { BlogPostSummary } from "@/data/blog";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

function formatShortDate(value: string) {
  const parsed = new Date(value.includes("T") ? value : `${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function WritingList({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <ul className="border-t border-border/70">
      {posts.map((post, index) => (
        <li key={post.slug}>
          <BlurFade inView delay={index * 0.05}>
            <Link
              href={`/blog/${post.slug}`}
              className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-border/70 py-7 sm:grid-cols-12 sm:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-bottom scale-y-0 rounded-2xl bg-foreground/[0.03] transition-transform duration-500 ease-out group-hover:scale-y-100 sm:-left-6 sm:-right-6"
              />
              <time
                dateTime={post.metadata.publishedAt}
                className="col-span-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:col-span-2"
              >
                {formatShortDate(post.metadata.publishedAt)}
              </time>

              <span className="min-w-0 sm:col-span-8">
                <span className="block text-balance font-display text-2xl font-medium leading-tight tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                  {post.metadata.title}
                </span>
                {post.metadata.summary && (
                  <span className="mt-2 line-clamp-1 block text-sm text-muted-foreground transition-transform delay-75 duration-500 group-hover:translate-x-2">
                    {post.metadata.summary}
                  </span>
                )}
              </span>

              <span className="flex items-center justify-end gap-4 sm:col-span-2">
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:inline">
                  {post.metadata.readingTime}
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </span>
            </Link>
          </BlurFade>
        </li>
      ))}
    </ul>
  );
}
