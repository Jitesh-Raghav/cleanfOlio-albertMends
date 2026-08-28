"use client";

import dynamic from "next/dynamic";

const CommentSystem = dynamic(
  () => import("./comment-system").then((module) => module.CommentSystem),
  {
    ssr: false,
    loading: () => <div className="min-h-32" aria-hidden="true" />,
  }
);

export function LazyCommentSystem({ slug }: { slug: string }) {
  return <CommentSystem slug={slug} />;
}