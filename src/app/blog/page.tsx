import { BlogBrowser } from "@/components/blog/blog-browser";
import { getBlogPosts } from "@/data/blog";

export const metadata = {
  title: "Blog",
  description: "Engineering blogs on Java, Spring Boot, System Design, AI and Distributed Systems.",
  alternates: {
    canonical: "https://jiteshraghav.vercel.app/blog",
  },
  openGraph: {
    title: "Engineering Blog | Jitesh Raghav",
    description:
      "Thoughts on Java, Spring Boot, Distributed Systems, AI and System Design.",
    url: "https://jiteshraghav.vercel.app/blog",
    images: ["https://jiteshraghav.vercel.app/blogd.jpeg"],
  },
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) => {
      if (Boolean(a.metadata.pinned) !== Boolean(b.metadata.pinned)) {
        return a.metadata.pinned ? -1 : 1;
      }

      return (
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime()
      );
    }
  );

  return (
    <section className="min-w-0 w-full space-y-8 pb-14 sm:space-y-10">
      <header>
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          Engineering notes
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Blog
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          Practical notes on backend systems, AI, and software engineering.
        </p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {posts.length} notes and counting
        </p>
      </header>
      <BlogBrowser posts={posts} />
    </section>
  );
}
