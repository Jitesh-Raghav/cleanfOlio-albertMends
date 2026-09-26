import { BlogBrowser } from "@/components/blog/blog-browser";
import { Accent } from "@/components/site/section-heading";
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
        <p className="eyebrow">
          <span className="text-brand">({String(posts.length).padStart(2, "0")})</span>&nbsp;&nbsp;Engineering notes
        </p>
        <h1 className="mt-5 font-display text-6xl font-medium leading-[0.92] tracking-[-0.05em] sm:text-7xl">
          The <Accent>blog.</Accent>
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Practical notes on backend systems, AI, and software engineering.
        </p>
      </header>
      <BlogBrowser posts={posts} />
    </section>
  );
}
