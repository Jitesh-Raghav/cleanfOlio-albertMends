import { NextResponse } from "next/server";
import { addBlogComment, getBlogInteractions } from "@/lib/blog-interactions";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  try {
    const state = await getBlogInteractions(slug);
    return NextResponse.json({
      slug,
      comments: state.comments,
      upvotes: state.upvotes,
      downvotes: state.downvotes,
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to retrieve comments" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const slug = String(body?.slug ?? "").trim();
  const username = String(body?.username ?? "").trim();
  const markdown = String(body?.markdown ?? "").trim();
  const visitorId = String(body?.visitorId ?? "").trim();
  const replyTo = body?.replyTo ?? null;
  const mood = String(body?.mood ?? "curious").trim();

  if (!slug || !visitorId || !username || !markdown) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const result = await addBlogComment(slug, {
    username,
    visitorId,
    markdown,
    replyTo,
    mood,
  });

  if (!result) {
    return NextResponse.json({ error: "Invalid comment" }, { status: 400 });
  }

  if ("rateLimited" in result && result.rateLimited) {
    return NextResponse.json({ error: "Too many comments. Please try again later." }, { status: 429 });
  }

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 503 });
  }

  return NextResponse.json(result);
}
