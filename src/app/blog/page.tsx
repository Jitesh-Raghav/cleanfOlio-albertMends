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
    <section className="space-y-8 pb-24">
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          Engineering notes
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Blog</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Practical notes on backend systems, AI, and software engineering.
        </p>
      </div>
      <BlogBrowser posts={posts} />
    </section>
  );
}
