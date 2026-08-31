"use client";

import type { BlogPostSummary } from "@/data/blog";
import { ChevronLeft, ChevronRight, Pin, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type BlogBrowserProps = {
  posts: BlogPostSummary[];
};

const PAGE_SIZE = 6;

export function BlogBrowser({ posts }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [userPinnedSlugs, setUserPinnedSlugs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const storedPins = window.localStorage.getItem("pinned-blog-slugs");
    if (!storedPins) return;

    try {
      const parsedPins = JSON.parse(storedPins);
      if (Array.isArray(parsedPins)) {
        setUserPinnedSlugs(parsedPins.filter((slug): slug is string => typeof slug === "string"));
      }
    } catch {
      window.localStorage.removeItem("pinned-blog-slugs");
    }
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = posts
    .filter(({ metadata }) =>
      [metadata.title, metadata.summary].some((value) =>
        String(value ?? "").toLowerCase().includes(normalizedQuery)
      )
    )
    .sort((a, b) => {
      const aPinned = Boolean(a.metadata.pinned) || userPinnedSlugs.includes(a.slug);
      const bPinned = Boolean(b.metadata.pinned) || userPinnedSlugs.includes(b.slug);
      return Number(bPinned) - Number(aPinned);
    });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const clampedPage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE
  );

  const getVisiblePages = (page: number, pages: number) => {
    if (pages <= 8) {
      return Array.from({ length: pages }, (_, index) => index + 1);
    }

    if (page <= 5) {
      return [1, 2, 3, 4, 5, 6, 7, 8, "ellipsis", pages];
    }

    if (page >= pages - 4) {
      return [1, "ellipsis", pages - 7, pages - 6, pages - 5, pages - 4, pages - 3, pages - 2, pages - 1, pages];
    }

    return [1, "ellipsis", page - 1, page, page + 1, "ellipsis", pages];
  };

  const visiblePages = getVisiblePages(clampedPage, totalPages);

  useEffect(() => {
    setCurrentPage(1);
  }, [normalizedQuery]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const togglePin = (slug: string) => {
    setUserPinnedSlugs((currentPins) => {
      const nextPins = currentPins.includes(slug)
        ? currentPins.filter((currentSlug) => currentSlug !== slug)
        : [...currentPins, slug];
      window.localStorage.setItem("pinned-blog-slugs", JSON.stringify(nextPins));
      return nextPins;
    });
  };

  return (
    <>
      <label className="relative block" htmlFor="blog-search">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search engineering notes"
          className="h-10 w-full rounded-md border border-border/60 bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring"
        />
      </label>

      {filteredPosts.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {paginatedPosts.map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.slug}
                className="group block h-full rounded-lg border border-border/60 p-5 transition-colors hover:border-border hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              >
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <time dateTime={post.metadata.publishedAt}>{post.metadata.publishedAt}</time>
                      <span aria-hidden="true">•</span>
                      <span>{post.metadata.readingTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        togglePin(post.slug);
                      }}
                      aria-label={userPinnedSlugs.includes(post.slug) ? "Unpin article" : "Pin article"}
                      title={userPinnedSlugs.includes(post.slug) ? "Unpin article" : "Pin article"}
                      className="z-10 inline-flex items-center gap-1 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <Pin
                        aria-hidden="true"
                        className={userPinnedSlugs.includes(post.slug) || post.metadata.pinned ? "size-3 fill-current text-foreground" : "size-3"}
                      />
                      {(userPinnedSlugs.includes(post.slug) || post.metadata.pinned) && <span className="font-medium text-foreground">Pinned</span>}
                    </button>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold tracking-tight group-hover:underline">
                    {post.metadata.title}
                  </h2>
                  <p className="mt-2 line-clamp-4 text-sm leading-6 text-muted-foreground">
                    {post.metadata.summary ?? "Read this engineering note."}
                  </p>
                  <div className="mt-auto pt-6 text-sm font-medium">
                    Read article <span className="transition-transform group-hover:translate-x-1">-&gt;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-4 flex items-center justify-center">
              <div className="flex w-full items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={clampedPage === 1}
                  className="inline-flex items-center justify-center gap-1 rounded-md border border-border/60 bg-transparent px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-45 hover:border-border"
                >
                  <ChevronLeft className="size-3.5" />
                  <span>Back</span>
                </button>

                <div className="flex items-center gap-1 overflow-hidden">
                  {visiblePages.map((page, index) => {
                    if (page === "ellipsis") {
                      return (
                        <span
                          key={`ellipsis-${index}`}
                          className="flex h-7 w-7 items-center justify-center text-xs font-medium text-foreground/70"
                        >
                          •••
                        </span>
                      );
                    }

                    const isActive = page === clampedPage;

                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => {
                          if (typeof page === "number") {
                            setCurrentPage(page);
                          }
                        }}
                        className={[
                          "flex h-7 w-7 items-center justify-center rounded-md border text-xs font-medium transition-colors",
                          isActive
                            ? "border-foreground bg-foreground text-background"
                            : "border-border/60 bg-transparent text-foreground hover:border-border",
                        ].join(" ")}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                  disabled={clampedPage === totalPages}
                  className="inline-flex items-center justify-center gap-1 rounded-md border border-border/60 bg-transparent px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-45 hover:border-border"
                >
                  <span>Next</span>
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="rounded-lg border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
          No engineering notes match &quot;{query}&quot;.
        </p>
      )}
    </>
  );
}