import { getBlogPosts } from "@/data/blog";
import Link from "next/link";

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
  const posts = await getBlogPosts();

  return (
    <section>
      <h1 className="font-medium text-2xl mb-8 tracking-tighter">Blog</h1>
      {posts
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1;
          }
          return 1;
        })
        .map((post) => (
          <Link
            className="flex flex-col space-y-1 mb-4"
            href={`/blog/${post.slug}`}
            prefetch={false}
            key={post.slug}
          >
            <div className="w-full flex flex-col">
              <p className="tracking-tight">{post.metadata.title}</p>
              <p className="h-6 text-xs text-muted-foreground">
                {post.metadata.publishedAt}
              </p>
            </div>
          </Link>
        ))}
    </section>
  );
}
