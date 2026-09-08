import { ReadingProgress } from "@/components/blog/reading-progress";
import { getBlogPosts, getPost, getPostMetadata } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
//import { LazyCommentSystem } from "@/components/blog/comment-system-lazy";
// Keep this page static; comments are loaded client-side by the CommentSystem.

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  const post = getPostMetadata(params.slug);

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  let ogImage = image ? `${DATA.url}${image}` : `${DATA.url}/og?title=${title}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function getAdjacentPosts(slug: string) {
  const ordered = getBlogPosts().sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
  );
  const index = ordered.findIndex((post) => post.slug === slug);

  return {
    newer: index > 0 ? ordered[index - 1] : undefined,
    older: index >= 0 ? ordered[index + 1] : undefined,
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  let post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const { newer, older } = getAdjacentPosts(params.slug);

  // Comments will be loaded on the client by the CommentSystem component.

  return (
    <section id="blog" className="min-w-0 w-full">
      <ReadingProgress />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${post.metadata.title}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />

      <Link
        href="/blog"
        className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        All notes
      </Link>

      <header className="mt-8">
        <h1 className="break-words text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
          {post.metadata.title}
        </h1>

        {post.metadata.summary && (
          <p className="mt-4 text-pretty text-[17px] leading-relaxed text-muted-foreground">
            {post.metadata.summary}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <time dateTime={post.metadata.publishedAt}>
            {formatDate(post.metadata.publishedAt)}
          </time>
          <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />
          <span>{post.metadata.readingTime} read</span>
        </div>
      </header>

      <hr className="my-10 border-border/60" />

      <article
        className="prose prose-neutral min-w-0 max-w-none break-words dark:prose-invert prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-[1.35rem] prose-h3:mt-8 prose-h3:text-lg prose-p:leading-[1.75] prose-a:break-words prose-a:font-medium prose-a:underline prose-a:decoration-foreground/30 prose-a:underline-offset-4 hover:prose-a:decoration-foreground prose-blockquote:border-l-2 prose-blockquote:border-foreground/25 prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-muted-foreground prose-strong:font-semibold prose-hr:border-border/60 prose-img:rounded-xl prose-img:border prose-img:border-border/60"
        dangerouslySetInnerHTML={{ __html: post.source }}
      ></article>

      {(older || newer) && (
        <nav
          aria-label="More notes"
          className="mt-16 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-2"
        >
          {older ? (
            <Link
              href={`/blog/${older.slug}`}
              className="group rounded-xl border border-border/60 p-4 transition-colors hover:border-foreground/25 hover:bg-accent/20"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
                Older
              </span>
              <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug">
                {older.metadata.title}
              </p>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}

          {newer && (
            <Link
              href={`/blog/${newer.slug}`}
              className="group rounded-xl border border-border/60 p-4 text-right transition-colors hover:border-foreground/25 hover:bg-accent/20 sm:col-start-2"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Newer
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug">
                {newer.metadata.title}
              </p>
            </Link>
          )}
        </nav>
      )}
      {/* <LazyCommentSystem slug={params.slug} /> */}
    </section>
  );
}
