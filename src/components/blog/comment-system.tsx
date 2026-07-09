"use client";

import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import { ArrowBigUp, ArrowBigDown, MessageCircle, Reply, Copy, Sparkles, Send, Smile } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import { cn } from "@/lib/utils";
import type { CommentNode, VoteType } from "@/lib/blog-interactions";import { AnimatePresence } from "framer-motion";



const ADJECTIVES = ["Shadow", "Silent", "Iron", "Crimson", "Night", "Nova", "Pixel", "Binary", "Blue", "Echo", "Cipher", "Byte", "Frost", "Dark", "Quantum", "Ghost", "Stack", "Code", "Metal", "Bright"];
const NOUNS = ["Fox", "Wolf", "Byte", "Falcon", "Nomad", "Knight", "Ghost", "Pixel", "Comet", "Storm", "X", "Wizard", "Nova", "Phoenix", "Coder", "Hunter", "Packet", "Raven", "Cipher", "Engine"];

const STORAGE_KEYS = {
  identity: "portfolio-blog-identity",
  visitor: "portfolio-blog-visitor-id",
  lastPost: "portfolio-blog-last-post",
};

type CommentSort = "newest" | "top" | "oldest";

type CommentSystemProps = {
  slug: string;
  initialComments?: CommentNode[];
  initialUpvotes?: number;
  initialDownvotes?: number;
};

type LocalComment = CommentNode & {
  localVote?: VoteType;
  pending?: boolean;
};

function generateIdentity() {
  if (typeof window === "undefined") return "Shadow Falcon";
  const existing = window.localStorage.getItem(STORAGE_KEYS.identity);
  if (existing) return existing;
  const name = `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${NOUNS[Math.floor(Math.random() * NOUNS.length)]}`;
  window.localStorage.setItem(STORAGE_KEYS.identity, name);
  return name;
}

function getVisitorId() {
  if (typeof window === "undefined") return null;
  const existing = window.localStorage.getItem(STORAGE_KEYS.visitor);
  if (existing) return existing;
  const next = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  window.localStorage.setItem(STORAGE_KEYS.visitor, next);
  return next;
}

function generateAvatar(seed: string) {
  const palette = ["#111827", "#3b82f6", "#8b5cf6", "#14b8a6", "#f59e0b"];
  const accent = palette[Math.abs(seed?.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % palette.length];
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="20" fill="${accent}"/><circle cx="32" cy="28" r="13" fill="white" opacity="0.9"/><path d="M14 54c4-10 14-15 18-15s14 5 18 15" fill="white" opacity="0.9"/></svg>`)}`;
}

function formatTime(dateString: string) {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

function sanitizeComment(content: string) {
  return content.trim().slice(0, 2000);
}

function sortComments(comments: LocalComment[], type: CommentSort): LocalComment[] {
  const copy = [...comments];
  if (type === "top") {
    copy.sort((a, b) => (b.score + b.replies.length) - (a.score + a.replies.length));
  } else if (type === "oldest") {
    copy.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  } else {
    copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return copy.map((comment) => ({
    ...comment,
    replies: sortComments(comment.replies as LocalComment[], type),
  }));
}

function addCommentToTree(nodes: LocalComment[], parentId: string | null, comment: LocalComment): LocalComment[] {
  if (!parentId) {
    return [comment, ...nodes];
  }

  return nodes.map((node) => {
    if (node.id === parentId) {
      return { ...node, replies: [comment, ...(node.replies ?? [])] };
    }

    return { ...node, replies: addCommentToTree(node.replies ?? [], parentId, comment) };
  });
}

function removePendingComment(nodes: LocalComment[], targetId: string): LocalComment[] {
  return nodes.flatMap((node) => {
    if (node.id === targetId) {
      return [];
    }

    const replies = removePendingComment(node.replies ?? [], targetId);
    return [{ ...node, replies }];
  });
}

function createLocalComments(comments: CommentNode[]) {
  return comments.map((comment) => ({ ...comment, replies: comment.replies ?? [], localVote: null }));
}

function updateCommentScore(nodes: LocalComment[], commentId: string, previousType: VoteType, nextType: VoteType): LocalComment[] {
  return nodes.map((node) => {
    if (node.id === commentId) {
      if (previousType === nextType) {
        if (previousType === "up") {
          return { ...node, score: Math.max(0, node.score - 1) };
        }
        if (previousType === "down") {
          return { ...node, score: Math.max(0, node.score + 1) };
        }
      } else if (!previousType && nextType) {
        return { ...node, score: node.score + (nextType === "up" ? 1 : -1) };
      } else if (previousType && !nextType) {
        return { ...node, score: node.score + (previousType === "up" ? -1 : 1) };
      } else if (previousType && nextType) {
        return { ...node, score: node.score + (previousType === "up" ? -2 : 2) };
      }
    }

    return { ...node, replies: updateCommentScore(node.replies ?? [], commentId, previousType, nextType) };
  });
}

export function CommentSystem({ slug, initialComments, initialUpvotes, initialDownvotes }: CommentSystemProps) {
  const [comments, setComments] = useState<LocalComment[]>(() => (initialComments ?? []).map((comment) => ({ ...comment, replies: comment.replies ?? [], localVote: null })));
  const [draft, setDraft] = useState("");
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<CommentSort>("newest");
  const [isPosting, setIsPosting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [identity, setIdentity] = useState("Shadow Falcon");
  const [visitorId, setVisitorId] = useState<string | null>(null);
  const [voteState, setVoteState] = useState<Record<string, VoteType>>({});
  const [upvotes, setUpvotes] = useState(initialUpvotes ?? 0);
  const [downvotes, setDownvotes] = useState(initialDownvotes ?? 0);

  useEffect(() => {
    const nextIdentity = generateIdentity();
    const nextVisitorId = getVisitorId();
    setIdentity(nextIdentity);
    setVisitorId(nextVisitorId);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const refreshComments = async () => {
      try {
        const response = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
        if (!response.ok || cancelled) return;
        const data = await response.json();
        if (Array.isArray(data.comments)) {
          setComments(createLocalComments(data.comments));
          setUpvotes(data.upvotes ?? 0);
          setDownvotes(data.downvotes ?? 0);
        }
      } catch {
        // keep the currently rendered comments if the refresh fails
      }
    };

    void refreshComments();
    const interval = window.setInterval(() => {
      void refreshComments();
    }, 10000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [slug]);

  const sortedComments = useMemo(() => sortComments(comments, sortBy), [comments, sortBy]);

  const submitComment = async () => {
    const content = sanitizeComment(draft);
    if (!content || !visitorId) return;

    const now = Date.now();
    if (typeof window !== "undefined") {
      const last = Number(window.localStorage.getItem(STORAGE_KEYS.lastPost) || 0);
      if (now - last < 20000) {
        setStatus("Please wait a moment before posting again.");
        return;
      }
      window.localStorage.setItem(STORAGE_KEYS.lastPost, String(now));
    }

    setIsPosting(true);
    setStatus("Posting your thought...");

    const optimisticId = `optimistic-${Date.now()}`;
    const newComment: LocalComment = {
      id: optimisticId,
      slug,
      username: identity,
      avatar: generateAvatar(identity),
      mood: "curious",
      markdown: content,
      createdAt: new Date().toISOString(),
      replyTo: replyTo ?? null,
      votes: 0,
      downvotes: 0,
      score: 0,
      replies: [],
      author: identity,
      avatarSeed: identity,
      content,
      pending: true,
      localVote: null,
    };

    setComments((prev) => addCommentToTree(prev, replyTo, newComment));
    setDraft("");
    setReplyTo(null);

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          username: identity,
          visitorId,
          markdown: content,
          replyTo,
          mood: "curious",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to post comment.");
      }

      setStatus("Comment posted.");
      const nextResponse = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
      const nextData = await nextResponse.json();

      if (nextResponse.ok && Array.isArray(nextData.comments) && nextData.comments.length > 0) {
        setComments(createLocalComments(nextData.comments));
        setUpvotes(nextData.upvotes ?? data?.state?.upvotes ?? upvotes);
        setDownvotes(nextData.downvotes ?? data?.state?.downvotes ?? downvotes);
      } else if (data?.comment) {
        // Preserve the posted comment if refreshing persisted comments fails.
        setComments((prev) => {
          const comment = { ...data.comment, replies: data.comment.replies ?? [], localVote: null };
          return addCommentToTree(removePendingComment(prev, optimisticId), data.comment.replyTo ?? null, comment);
        });

        setUpvotes(data.state?.upvotes ?? upvotes);
        setDownvotes(data.state?.downvotes ?? downvotes);
      }
    } catch {
      setComments((prev) => removePendingComment(prev, optimisticId));
      setStatus("Failed to post. Please try again.");
    } finally {
      setIsPosting(false);
    }
  };

  const toggleCommentVote = async (commentId: string, type: VoteType) => {
    if (!visitorId) return;

    const previousType = voteState[commentId] ?? null;
    const nextType = previousType === type ? null : type;

    setVoteState((prev) => ({ ...prev, [commentId]: nextType }));
    setComments((prev) => updateCommentScore(prev, commentId, previousType, nextType));

    try {
      const response = await fetch("/api/comments/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, commentId, visitorId, type: nextType }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to save vote.");
      }

      setComments(data.state.comments.map((comment: CommentNode) => ({ ...comment, replies: comment.replies ?? [], localVote: null })));
      setUpvotes(data.state.upvotes ?? 0);
      setDownvotes(data.state.downvotes ?? 0);
    } catch {
      setVoteState((prev) => ({ ...prev, [commentId]: previousType }));
      setComments((prev) => updateCommentScore(prev, commentId, nextType, previousType));
      setStatus("Vote failed. Please try again.");
    }
  };

  const toggleArticleVote = async (type: "up" | "down") => {
    if (!visitorId) return;

    const key = `article:${slug}`;
    const previousType = voteState[key] ?? null;
    const nextType = previousType === type ? null : type;

    setVoteState((prev) => ({ ...prev, [key]: nextType }));

    if (previousType === "up") {
      setUpvotes((prev) => Math.max(0, prev - 1));
    } else if (previousType === "down") {
      setDownvotes((prev) => Math.max(0, prev - 1));
    }

    if (nextType === "up") {
      setUpvotes((prev) => prev + 1);
    } else if (nextType === "down") {
      setDownvotes((prev) => prev + 1);
    }

    try {
      const response = await fetch("/api/comments/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, visitorId, type: nextType }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to save vote.");
      }

      setComments(data.state.comments.map((comment: CommentNode) => ({ ...comment, replies: comment.replies ?? [], localVote: null })));
      setUpvotes(data.state.upvotes ?? 0);
      setDownvotes(data.state.downvotes ?? 0);
    } catch {
      setVoteState((prev) => ({ ...prev, [key]: previousType }));
      if (previousType === "up") {
        setUpvotes((prev) => prev + 1);
      } else if (previousType === "down") {
        setDownvotes((prev) => prev + 1);
      }
      if (nextType === "up") {
        setUpvotes((prev) => Math.max(0, prev - 1));
      } else if (nextType === "down") {
        setDownvotes((prev) => Math.max(0, prev - 1));
      }
      setStatus("Vote failed. Please try again.");
    }
  };

  return (
    <section className="mt-10 max-w-[760px] rounded-2xl border border-neutral-200/80 bg-white/70 p-4 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)] backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/80 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 pb-4 dark:border-neutral-800">
        <div>
          {/* <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-800/70 dark:text-neutral-300">
            <Sparkles size={12} />
            Discussion
          </div> */}
          <h2 className="text-lg font-semibold tracking-tight">Liked the blog?</h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Maybe upvote and drop a comment. I can take it.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100/80 px-3 py-2 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-800/70 dark:text-neutral-300">
          <MessageCircle size={16} />
          {comments.length} discussions
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => void toggleArticleVote("up")} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition", voteState[`article:${slug}`] === "up" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200")}> 
          <ArrowBigUp size={16} />
          Upvote {upvotes}
        </motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={() => void toggleArticleVote("down")} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition", voteState[`article:${slug}`] === "down" ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-400" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200")}> 
          <ArrowBigDown size={16} />
          Downvote {downvotes}
        </motion.button>
      </div>
      

      <div className="mt-5">

  {!isComposerOpen ? (
    <button
      onClick={() => setIsComposerOpen(true)}
      className="flex w-full items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800"
    >
      <div className="flex items-center gap-3">

        <img
          src={generateAvatar(identity)}
          className="h-10 w-10 rounded-full"
        />

        <div className="text-left">

          <p className="text-sm font-medium">
            {identity}
          </p>

          <p className="text-sm text-neutral-500">
            Share your thoughts...
          </p>

        </div>

      </div>

      <MessageCircle
        size={18}
        className="text-neutral-500"
      />

    </button>
  ) : (
    <AnimatePresence>

      <motion.div
        initial={{
          opacity: 0,
          height: 0
        }}
        animate={{
          opacity: 1,
          height: "auto"
        }}
        exit={{
          opacity: 0,
          height: 0
        }}
        className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950"
      >

        <div className="mb-4 flex items-center gap-3">

          <img
            src={generateAvatar(identity)}
            className="h-10 w-10 rounded-full"
          />

          <div>

            <p className="font-medium">
              {identity}
            </p>

            <p className="text-xs text-neutral-500">
              Anonymous developer
            </p>

          </div>

        </div>

        <textarea
          rows={5}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full resize-none rounded-xl border border-neutral-200 bg-white p-4 text-sm outline-none transition focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900"
        />

        <div className="mt-4 flex justify-end gap-2">

          <button
            onClick={() => {
              setIsComposerOpen(false);
              setReplyTo(null);
            }}
            className="rounded-full px-4 py-2 text-sm text-neutral-500"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              void submitComment();
              setIsComposerOpen(false);
            }}
            disabled={!draft.trim()}
            className="rounded-full bg-black px-5 py-2 text-sm font-medium text-white dark:bg-white dark:text-black"
          >
            Comment
          </button>

        </div>

      </motion.div>

    </AnimatePresence>
  )}

</div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-2 py-1 dark:border-neutral-800 dark:bg-neutral-950">
          {(["newest", "top", "oldest"] as CommentSort[]).map((value) => (
            <button key={value} onClick={() => setSortBy(value)} className={cn("rounded-full px-3 py-1.5 text-sm capitalize transition", sortBy === value ? "bg-black text-white dark:bg-white dark:text-black" : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800")}>{value}</button>
          ))}
        </div>
        <div className="text-sm text-neutral-500 dark:text-neutral-400">Sorted by {sortBy}</div>
      </div>

      <div className="mt-6 space-y-4">
        {sortedComments.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/70 p-8 text-center dark:border-neutral-800 dark:bg-neutral-950/70">
            <div className="mb-3 inline-flex rounded-full border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <MessageCircle size={18} />
            </div>
            <h3 className="font-medium">No discussions yet.</h3>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Be the first developer to start one.</p>
          </motion.div>
        ) : sortedComments.map((comment: LocalComment) => (
          <motion.article key={comment.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-neutral-200/70 bg-white/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950/70">
            <div className="flex items-start gap-3">
              <img src={comment.avatar || generateAvatar(comment.avatarSeed || comment.username)} alt={comment.username} className="mt-0.5 h-10 w-10 rounded-full border border-neutral-200 object-cover dark:border-neutral-800" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-sm">{comment.username}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{formatTime(comment.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-100 px-2 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                   <span className="font-medium text-neutral-900 dark:text-white">
        {comment.username}
    </span>

    <span>•</span>

    <span>{formatTime(comment.createdAt)}</span>

    {comment.score > 0 && (
        <>
            <span>•</span>
            <span>{comment.score} upvotes</span>
        </>
    )}
                  </div>
                </div>
                <div className="prose prose-sm mt-3 max-w-none break-words text-neutral-700 dark:prose-invert dark:text-neutral-300">
                  <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{comment.markdown}</ReactMarkdown>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <button onClick={() => setReplyTo(comment.id)} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800">
                    <Reply size={14} /> Reply
                  </button>
                  {/* <button className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800">
                    <Copy size={14} /> Copy link
                  </button> */}
                  <motion.button whileTap={{ scale: 0.96 }} onClick={() => void toggleCommentVote(comment.id, "up")} className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-1.5 transition", voteState[comment.id] === "up" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800")}> 
                    <ArrowBigUp size={14} /> Upvote
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.96 }} onClick={() => void toggleCommentVote(comment.id, "down")} className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-1.5 transition", voteState[comment.id] === "down" ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-400" : "border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800")}> 
                    <ArrowBigDown size={14} /> Downvote
                  </motion.button>
                </div>
                {comment.replies?.length ? <div className="mt-4 space-y-3 border-l border-neutral-200 pl-4 dark:border-neutral-800">
                  {comment.replies.map((reply: LocalComment) => (
                    <div key={reply.id} className="rounded-xl bg-neutral-50/80 p-3 dark:bg-neutral-900/70">
                      <div className="flex items-start gap-2">
                        <img src={reply.avatar || generateAvatar(reply.avatarSeed || reply.username)} alt={reply.username} className="h-8 w-8 rounded-full border border-neutral-200 object-cover dark:border-neutral-800" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium">{reply.username}</p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">{formatTime(reply.createdAt)}</p>
                          </div>
                          <div className="prose prose-sm mt-2 max-w-none break-words text-neutral-700 dark:prose-invert dark:text-neutral-300">
                            <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{reply.markdown}</ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div> : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
