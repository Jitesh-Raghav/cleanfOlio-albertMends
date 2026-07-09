import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";

export type VoteType = "up" | "down" | null;

export type CommentNode = {
  id: string;
  slug: string;
  username: string;
  avatar: string;
  mood: string;
  markdown: string;
  createdAt: string;
  replyTo: string | null;
  votes: number;
  downvotes: number;
  score: number;
  replies: CommentNode[];
  author?: string;
  avatarSeed?: string;
  content?: string;
};

export type BlogInteractionState = {
  upvotes: number;
  downvotes: number;
  comments: CommentNode[];
};

type BlogInteractionsStore = Record<string, BlogInteractionState>;

const storePath = path.join(process.cwd(), "src", "data", "blog-interactions.json");
const FALLBACK_RATE_LIMITS = new Map<string, { count: number; resetAt: number }>();
const COMMENT_RATE_LIMIT_MAX = 5;
const COMMENT_RATE_LIMIT_WINDOW_SECONDS = 60 * 60;
const isVercel = process.env.VERCEL === "1";
const useFallbackStore = !isVercel;

function getRedisClient() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return null;
  }

  return new Redis({ url, token });
}

export function hasPersistentStore() {
  try {
    const redis = getRedisClient();
    return Boolean(redis) || useFallbackStore;
  } catch {
    return useFallbackStore;
  }
}

function createDefaultState(): BlogInteractionState {
  return {
    upvotes: 0,
    downvotes: 0,
    comments: [],
  };
}

function sanitizeText(value: string) {
  return value.replace(/<[^>]*>/g, "").trim().slice(0, 2000);
}

function buildAvatar(seed: string) {
  const palette = ["#111827", "#3b82f6", "#8b5cf6", "#14b8a6", "#f59e0b"];
  const accent = palette[Math.abs(seed.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)) % palette.length];
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="20" fill="${accent}"/><circle cx="32" cy="28" r="13" fill="white" opacity="0.9"/><path d="M14 54c4-10 14-15 18-15s14 5 18 15" fill="white" opacity="0.9"/></svg>`)}`;
}

function normalizeComments(comments: CommentNode[]): CommentNode[] {
  return comments.map((comment) => ({
    ...comment,
    replies: normalizeComments(comment.replies ?? []),
    votes: Number(comment.votes ?? 0),
    downvotes: Number(comment.downvotes ?? 0),
    score: Number(comment.score ?? Number(comment.votes ?? 0) - Number(comment.downvotes ?? 0)),
    replyTo: comment.replyTo ?? null,
    author: comment.username ?? comment.author ?? "Guest",
    avatarSeed: comment.avatarSeed ?? comment.username ?? comment.author ?? "Guest",
    content: comment.markdown ?? comment.content ?? "",
  }));
}

async function readFallbackStore(): Promise<BlogInteractionsStore> {
  try {
    await fs.access(storePath);
    const raw = await fs.readFile(storePath, "utf-8");
    return JSON.parse(raw) as BlogInteractionsStore;
  } catch {
    if (!useFallbackStore) {
      return {};
    }

    await fs.mkdir(path.dirname(storePath), { recursive: true });
    await fs.writeFile(storePath, JSON.stringify({}, null, 2));
    return {};
  }
}

async function writeFallbackStore(store: BlogInteractionsStore) {
  if (!useFallbackStore) {
    return;
  }

  await fs.mkdir(path.dirname(storePath), { recursive: true });
  await fs.writeFile(storePath, JSON.stringify(store, null, 2));
}

async function getStoredState(slug: string): Promise<BlogInteractionState> {
  const redis = getRedisClient();

  if (redis) {
    try {
      const [commentsRaw, articleVotesRaw] = await Promise.all([
        redis.get<any>(`comments:${slug}`),
        redis.get<any>(`article:${slug}:votes`),
      ]);

      let comments: CommentNode[] = [];
      if (commentsRaw) {
        if (typeof commentsRaw === "string") {
          comments = normalizeComments(JSON.parse(commentsRaw) as CommentNode[]);
        } else if (Array.isArray(commentsRaw)) {
          comments = normalizeComments(commentsRaw as CommentNode[]);
        } else if (typeof commentsRaw === "object") {
          comments = normalizeComments(commentsRaw as CommentNode[]);
        }
      }

      let articleVoteState: { upvotes?: number; downvotes?: number } | null = null;
      if (articleVotesRaw) {
        if (typeof articleVotesRaw === "string") {
          articleVoteState = JSON.parse(articleVotesRaw);
        } else if (typeof articleVotesRaw === "object") {
          articleVoteState = articleVotesRaw;
        }
      }

      const upvotes = articleVoteState?.upvotes ?? 0;
      const downvotes = articleVoteState?.downvotes ?? 0;

      return {
        upvotes,
        downvotes,
        comments,
      };
    } catch (error) {
      if (!useFallbackStore) {
        throw new Error(`Redis read failed and fallback disabled: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  if (!useFallbackStore) {
    throw new Error("Persistent comments store unavailable");
  }

  const store = await readFallbackStore();
  const existing = store[slug];
  return existing ? { ...existing, comments: normalizeComments(existing.comments ?? []) } : createDefaultState();
}

async function saveStoredState(slug: string, state: BlogInteractionState) {
  const redis = getRedisClient();

  if (redis) {
    try {
      await Promise.all([
        redis.set(`comments:${slug}`, JSON.stringify(state.comments)),
        redis.set(`article:${slug}:votes`, JSON.stringify({ upvotes: state.upvotes, downvotes: state.downvotes })),
      ]);
      return;
    } catch (error) {
      if (!useFallbackStore) {
        throw new Error(`Redis write failed and fallback disabled: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  if (!useFallbackStore) {
    throw new Error("Persistent comments store unavailable");
  }

  const store = await readFallbackStore();
  store[slug] = {
    ...state,
    comments: normalizeComments(state.comments ?? []),
  };
  try {
    await writeFallbackStore(store);
  } catch (error) {
    throw new Error(`Fallback write failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function findComment(comments: CommentNode[], commentId: string): CommentNode | null {
  for (const comment of comments) {
    if (comment.id === commentId) {
      return comment;
    }

    const nested = findComment(comment.replies ?? [], commentId);
    if (nested) {
      return nested;
    }
  }

  return null;
}

async function canCreateComment(slug: string, visitorId: string) {
  const redis = getRedisClient();
  const key = `rate:${slug}:${visitorId}`;

  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, COMMENT_RATE_LIMIT_WINDOW_SECONDS);
      }
      return count <= COMMENT_RATE_LIMIT_MAX;
    } catch {
      // fall back to the in-memory limiter
    }
  }

  const now = Date.now();
  const existing = FALLBACK_RATE_LIMITS.get(key);

  if (!existing || existing.resetAt < now) {
    FALLBACK_RATE_LIMITS.set(key, { count: 1, resetAt: now + COMMENT_RATE_LIMIT_WINDOW_SECONDS * 1000 });
    return true;
  }

  if (existing.count >= COMMENT_RATE_LIMIT_MAX) {
    return false;
  }

  existing.count += 1;
  return true;
}

function attachReply(comments: CommentNode[], parentId: string, comment: CommentNode): CommentNode[] {
  return comments.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        replies: [comment, ...(node.replies ?? [])],
      };
    }

    return {
      ...node,
      replies: attachReply(node.replies ?? [], parentId, comment),
    };
  });
}

export async function getBlogInteractions(slug: string): Promise<BlogInteractionState> {
  return getStoredState(slug);
}

export async function addBlogVote(slug: string, visitorId: string, type: "up" | "down") {
  const state = await getStoredState(slug);
  const redis = getRedisClient();
  const visitorVoteKey = `article-vote:${slug}:${visitorId}`;
  const voteSetKey = `article-votes:${slug}`;
  const previousType = redis ? ((await redis.get<string | null>(visitorVoteKey)) as VoteType) : null;

  if (previousType === type) {
    state.upvotes = Math.max(0, state.upvotes - (type === "up" ? 1 : 0));
    state.downvotes = Math.max(0, state.downvotes - (type === "down" ? 1 : 0));

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${type}`), redis.del(visitorVoteKey)]);
    }
  } else if (previousType && previousType !== type) {
    state.upvotes = Math.max(0, state.upvotes - (previousType === "up" ? 1 : 0));
    state.downvotes = Math.max(0, state.downvotes - (previousType === "down" ? 1 : 0));
    state.upvotes += type === "up" ? 1 : 0;
    state.downvotes += type === "down" ? 1 : 0;

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.sadd(voteSetKey, `${visitorId}:${type}`), redis.set(visitorVoteKey, type)]);
    }
  } else {
    state.upvotes += type === "up" ? 1 : 0;
    state.downvotes += type === "down" ? 1 : 0;

    if (redis) {
      await Promise.all([redis.sadd(voteSetKey, `${visitorId}:${type}`), redis.set(visitorVoteKey, type)]);
    }
  }

  await saveStoredState(slug, state);
  return state;
}

export async function addBlogComment(
  slug: string,
  input: {
    username: string;
    visitorId: string;
    markdown: string;
    replyTo?: string | null;
    mood?: string;
    avatarSeed?: string;
  },
) {
  const trimmedUsername = sanitizeText(input.username || "Guest");
  const trimmedMarkdown = sanitizeText(input.markdown || "");

  if (!trimmedUsername || !trimmedMarkdown) {
    return null;
  }

  const allowed = await canCreateComment(slug, input.visitorId);
  if (!allowed) {
    return { rateLimited: true };
  }

  const redis = getRedisClient();
  // If we're running in an environment where fallback filesystem
  // persistence is disabled (e.g. Vercel) and Redis is not configured,
  // we must not accept comments because they cannot be persisted.
  if (!redis && !useFallbackStore) {
    return { error: "Comments are unavailable: no persistent store configured" };
  }

  const state = await getStoredState(slug);
  const newComment: CommentNode = {
    id: `${slug}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    slug,
    username: trimmedUsername,
    avatar: buildAvatar(input.avatarSeed || trimmedUsername),
    mood: input.mood || "curious",
    markdown: trimmedMarkdown,
    createdAt: new Date().toISOString(),
    replyTo: input.replyTo ?? null,
    votes: 0,
    downvotes: 0,
    score: 0,
    replies: [],
    author: trimmedUsername,
    avatarSeed: input.avatarSeed || trimmedUsername,
    content: trimmedMarkdown,
  };

  if (input.replyTo) {
    const nextComments = attachReply(state.comments ?? [], input.replyTo, newComment);
    state.comments = nextComments;
  } else {
    state.comments = [newComment, ...(state.comments ?? [])];
  }

  await saveStoredState(slug, state);
  return { comment: newComment, state };
}

export async function toggleCommentVote(slug: string, commentId: string, visitorId: string, nextType: VoteType) {
  const state = await getStoredState(slug);
  const comment = findComment(state.comments, commentId);

  if (!comment) {
    return null;
  }

  const redis = getRedisClient();
  const visitorVoteKey = `comment-vote:${commentId}:${visitorId}`;
  const voteSetKey = `votes:${commentId}`;
  const previousType = redis ? ((await redis.get<string | null>(visitorVoteKey)) as VoteType) : null;

  if (previousType === nextType) {
    if (previousType === "up") {
      comment.votes = Math.max(0, comment.votes - 1);
      comment.score = Math.max(0, comment.score - 1);
    } else if (previousType === "down") {
      comment.downvotes = Math.max(0, comment.downvotes - 1);
      comment.score = Math.max(0, comment.score + 1);
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.del(visitorVoteKey)]);
    }
  } else if (!previousType && nextType) {
    if (nextType === "up") {
      comment.votes += 1;
      comment.score += 1;
    } else {
      comment.downvotes += 1;
      comment.score -= 1;
    }

    if (redis) {
      await Promise.all([redis.sadd(voteSetKey, `${visitorId}:${nextType}`), redis.set(visitorVoteKey, nextType)]);
    }
  } else if (previousType && !nextType) {
    if (previousType === "up") {
      comment.votes = Math.max(0, comment.votes - 1);
      comment.score = Math.max(0, comment.score - 1);
    } else {
      comment.downvotes = Math.max(0, comment.downvotes - 1);
      comment.score = Math.max(0, comment.score + 1);
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.del(visitorVoteKey)]);
    }
  } else if (previousType && nextType) {
    if (previousType === "up") {
      comment.votes = Math.max(0, comment.votes - 1);
      comment.score = Math.max(0, comment.score - 1);
    } else {
      comment.downvotes = Math.max(0, comment.downvotes - 1);
      comment.score = Math.max(0, comment.score + 1);
    }

    if (nextType === "up") {
      comment.votes += 1;
      comment.score += 1;
    } else {
      comment.downvotes += 1;
      comment.score -= 1;
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.sadd(voteSetKey, `${visitorId}:${nextType}`), redis.set(visitorVoteKey, nextType)]);
    }
  }

  await saveStoredState(slug, state);
  return { state, comment };
}

export async function toggleArticleVote(slug: string, visitorId: string, nextType: VoteType) {
  const state = await getStoredState(slug);
  const redis = getRedisClient();
  const visitorVoteKey = `article-vote:${slug}:${visitorId}`;
  const voteSetKey = `article-votes:${slug}`;
  const previousType = redis ? ((await redis.get<string | null>(visitorVoteKey)) as VoteType) : null;

  if (previousType === nextType) {
    if (previousType === "up") {
      state.upvotes = Math.max(0, state.upvotes - 1);
    } else if (previousType === "down") {
      state.downvotes = Math.max(0, state.downvotes - 1);
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.del(visitorVoteKey)]);
    }
  } else if (!previousType && nextType) {
    if (nextType === "up") {
      state.upvotes += 1;
    } else {
      state.downvotes += 1;
    }

    if (redis) {
      await Promise.all([redis.sadd(voteSetKey, `${visitorId}:${nextType}`), redis.set(visitorVoteKey, nextType)]);
    }
  } else if (previousType && !nextType) {
    if (previousType === "up") {
      state.upvotes = Math.max(0, state.upvotes - 1);
    } else {
      state.downvotes = Math.max(0, state.downvotes - 1);
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.del(visitorVoteKey)]);
    }
  } else if (previousType && nextType) {
    if (previousType === "up") {
      state.upvotes = Math.max(0, state.upvotes - 1);
    } else {
      state.downvotes = Math.max(0, state.downvotes - 1);
    }

    if (nextType === "up") {
      state.upvotes += 1;
    } else {
      state.downvotes += 1;
    }

    if (redis) {
      await Promise.all([redis.srem(voteSetKey, `${visitorId}:${previousType}`), redis.sadd(voteSetKey, `${visitorId}:${nextType}`), redis.set(visitorVoteKey, nextType)]);
    }
  }

  await saveStoredState(slug, state);
  return state;
}
