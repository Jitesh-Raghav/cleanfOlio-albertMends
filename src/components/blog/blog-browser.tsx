"use client";

import type { BlogPostSummary } from "@/data/blog";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pin, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type BlogBrowserProps = {
  posts: BlogPostSummary[];
};

const PAGE_SIZE = 6;

function formatListDate(value: string) {
  const parsed = new Date(value.includes("T") ? value : `${value}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogBrowser({ posts }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [userPinnedSlugs, setUserPinnedSlugs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      event.preventDefault();
      searchRef.current?.focus();
    };

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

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

  // The newest note gets a full-width treatment, but only on an unfiltered first page.
  const showFeatured = !isSearching && clampedPage === 1 && paginatedPosts.length > 1;
  const featuredPost = showFeatured ? paginatedPosts[0] : undefined;
  const listPosts = showFeatured ? paginatedPosts.slice(1) : paginatedPosts;

  const isPinned = (slug: string, pinned?: boolean) =>
    Boolean(pinned) || userPinnedSlugs.includes(slug);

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

  const goToPage = (page: number) => {
    setCurrentPage(page);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const togglePin = (slug: string) => {
    setUserPinnedSlugs((currentPins) => {
      const nextPins = currentPins.includes(slug)
        ? currentPins.filter((currentSlug) => currentSlug !== slug)
        : [...currentPins, slug];
      window.localStorage.setItem("pinned-blog-slugs", JSON.stringify(nextPins));
      return nextPins;
    });
  };

  const renderPinButton = (post: BlogPostSummary, className?: string) => {
    const pinned = isPinned(post.slug, post.metadata.pinned);

    return (
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          togglePin(post.slug);
        }}
        aria-label={userPinnedSlugs.includes(post.slug) ? "Unpin article" : "Pin article"}
        className={cn(
          "z-10 inline-flex shrink-0 items-center gap-1 rounded-md p-1.5 text-muted-foreground opacity-0 transition-all hover:bg-accent hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring group-hover:opacity-100",
          pinned && "opacity-100",
          className
        )}
      >
        <Pin className={cn("size-3.5", pinned && "fill-current text-foreground")} />
      </button>
    );
  };

  return (
    <div className="min-w-0 w-full space-y-6 sm:space-y-8">
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="blog-search"
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search engineering notes"
          aria-label="Search engineering notes"
          className="h-12 w-full rounded-full border border-border/70 bg-card/60 pl-11 pr-14 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-brand/60 focus:bg-accent/20 [&::-webkit-search-cancel-button]:hidden"
        />
        <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 select-none rounded border border-border/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
          /
        </kbd>
      </div>

      {isSearching && (
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          {filteredPosts.length} {filteredPosts.length === 1 ? "result" : "results"}
        </p>
      )}

      {filteredPosts.length > 0 ? (
        <div ref={listRef} className="min-w-0 scroll-mt-8 space-y-6 sm:space-y-8">
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group relative block min-w-0 overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-6 transition-colors hover:border-brand/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/[0.12] via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    {isPinned(featuredPost.slug, featuredPost.metadata.pinned)
                      ? "Pinned"
                      : "Latest"}
                  </span>
                  {renderPinButton(featuredPost, "-mr-1 -mt-1")}
                </div>

                <h2 className="mt-5 break-words text-balance font-display text-2xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                  {featuredPost.metadata.title}
                </h2>
                <p className="mt-3 line-clamp-3 text-pretty leading-relaxed text-muted-foreground">
                  {featuredPost.metadata.summary ?? "Read this engineering note."}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px] sm:tracking-[0.22em]">
                  <time dateTime={featuredPost.metadata.publishedAt}>
                    {formatListDate(featuredPost.metadata.publishedAt)}
                  </time>
                  <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />
                  <span>{featuredPost.metadata.readingTime}</span>
                  <ArrowUpRight className="ml-auto size-4 text-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
              </div>
            </Link>
          )}

          <div className="min-w-0 divide-y divide-border/60 border-y border-border/60">
            {listPosts.map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.slug}
                className="group relative block min-w-0 py-5 transition-colors hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:-mx-3 sm:px-3 sm:py-6"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:gap-x-3 sm:text-[11px] sm:tracking-[0.22em]">
                  <time dateTime={post.metadata.publishedAt}>
                    {formatListDate(post.metadata.publishedAt)}
                  </time>
                  <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />
                  <span>{post.metadata.readingTime}</span>
                  {isPinned(post.slug, post.metadata.pinned) && (
                    <span className="font-medium text-foreground">Pinned</span>
                  )}
                  {renderPinButton(post, "ml-auto -my-1")}
                </div>

                <h2 className="mt-2.5 break-words text-pretty font-display text-lg font-medium leading-snug tracking-[-0.02em] sm:text-xl">
                  <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                    {post.metadata.title}
                  </span>
                </h2>

                <p className="mt-2 line-clamp-3 break-words text-pretty text-sm leading-relaxed text-muted-foreground sm:line-clamp-2">
                  {post.metadata.summary ?? "Read this engineering note."}
                </p>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex w-full min-w-0 items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => goToPage(Math.max(1, clampedPage - 1))}
                disabled={clampedPage === 1}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/60 px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-foreground/25 hover:bg-accent/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border/60 disabled:hover:bg-transparent sm:px-3 sm:text-sm"
              >
                <ChevronLeft className="size-3.5" />
                <span>Back</span>
              </button>

              <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground sm:hidden">
                {clampedPage} / {totalPages}
              </span>

              <div className="hidden items-center gap-1 sm:flex">
                {visiblePages.map((page, index) => {
                  if (page === "ellipsis") {
                    return (
                      <span
                        key={`ellipsis-${index}`}
                        className="flex size-8 items-center justify-center text-xs text-muted-foreground"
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
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => {
                        if (typeof page === "number") {
                          goToPage(page);
                        }
                      }}
                      className={cn(
                        "flex size-8 items-center justify-center rounded-full text-xs font-medium transition-colors",
                        isActive
                          ? "bg-brand text-brand-foreground"
                          : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
                      )}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goToPage(Math.min(totalPages, clampedPage + 1))}
                disabled={clampedPage === totalPages}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/60 px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-foreground/25 hover:bg-accent/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border/60 disabled:hover:bg-transparent sm:px-3 sm:text-sm"
              >
                <span>Next</span>
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/60 px-6 py-16 text-center">
          <p className="text-sm font-medium">No notes match &quot;{query}&quot;</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
