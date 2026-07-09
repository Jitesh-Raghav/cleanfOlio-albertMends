import { NextResponse } from "next/server";
import { toggleArticleVote, toggleCommentVote, hasPersistentStore } from "@/lib/blog-interactions";

export async function POST(request: Request) {
  const body = await request.json();
  const slug = String(body?.slug ?? "").trim();
  const visitorId = String(body?.visitorId ?? "").trim();
  const commentId = body?.commentId ? String(body.commentId) : null;
  const type = body?.type ?? null;

  if (!slug || !visitorId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!hasPersistentStore()) {
    return NextResponse.json({ error: "Voting is unavailable: no persistent store configured" }, { status: 503 });
  }

  if (commentId) {
    const result = await toggleCommentVote(slug, commentId, visitorId, type);
    if (!result) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  }

  const state = await toggleArticleVote(slug, visitorId, type);
  return NextResponse.json({ state });
}
