import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { cache } from "react";
import { unified } from "unified";

export type BlogMetadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  pinned?: boolean;
  readingTime?: string;
};

function getReadingTime(content: string, metadata: Record<string, unknown>) {
  const explicitReadingTime =
    typeof metadata.readingTime === "string" ? metadata.readingTime.trim() : "";

  if (explicitReadingTime) {
    return explicitReadingTime;
  }

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));

  return `${minutes} min`;
}

export type BlogPostSummary = {
  metadata: BlogMetadata;
  slug: string;
};

const markdownProcessor = unified()
  .use(remarkParse)
  .use(remarkRehype)
  .use(rehypePrettyCode, {
    theme: {
      light: "min-light",
      dark: "min-dark",
    },
    keepBackground: false,
  })
  .use(rehypeStringify);

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

export async function markdownToHTML(markdown: string) {
  const p = await markdownProcessor.process(markdown);

  return p.toString();
}

export const getPostMetadata = cache((slug: string) => {
  const filePath = path.join("content", `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content, data: metadata } = matter(source);

  return {
    metadata: {
      ...metadata,
      readingTime: getReadingTime(content, metadata),
    } as BlogMetadata,
    slug,
  };
});

export const getPost = cache(async (slug: string) => {
  const filePath = path.join("content", `${slug}.mdx`);
  let source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata: {
      ...metadata,
      readingTime: getReadingTime(rawContent, metadata),
    } as BlogMetadata,
    slug,
  };
});

function getAllPosts(dir: string): BlogPostSummary[] {
  let mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const slug = path.basename(file, path.extname(file));
    const source = fs.readFileSync(path.join(dir, file), "utf-8");
    const { content, data: metadata } = matter(source);

    return {
      metadata: {
        ...metadata,
        readingTime: getReadingTime(content, metadata),
      } as BlogMetadata,
      slug,
    };
  });
}

export const getBlogPosts = cache((): BlogPostSummary[] => {
  return getAllPosts(path.join(process.cwd(), "content"));
});
