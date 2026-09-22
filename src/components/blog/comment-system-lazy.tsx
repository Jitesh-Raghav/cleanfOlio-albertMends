"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const CommentSystem = dynamic(
  () => import("./comment-system").then((module) => module.CommentSystem),
  {
    ssr: false,
    loading: () => <div className="min-h-32" aria-hidden="true" />,
  }
);

export function LazyCommentSystem({ slug }: { slug: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "640px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="min-h-32">
      {shouldLoad ? <CommentSystem slug={slug} /> : null}
    </div>
  );
}
