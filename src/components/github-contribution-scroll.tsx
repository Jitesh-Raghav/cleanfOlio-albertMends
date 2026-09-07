"use client";

import React from "react";

interface GithubContributionScrollProps {
  children: React.ReactNode;
}

export function GithubContributionScroll({
  children,
}: GithubContributionScrollProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    scrollElement.scrollLeft = scrollElement.scrollWidth;
  }, []);

  return (
    <div ref={scrollRef} className="github-contribution-scroll overflow-x-auto rounded-lg border border-border/60 p-4">
      {children}
    </div>
  );
}
