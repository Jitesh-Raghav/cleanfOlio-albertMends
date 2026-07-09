"use server";

import { revalidatePath } from "next/cache";
import { addBlogComment, addBlogVote } from "@/lib/blog-interactions";

export async function handleBlogVote(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();
  const visitorId = String(formData.get("visitorId") ?? "").trim();
  const type = String(formData.get("type") ?? "up");

  if (!slug || !visitorId) {
    return;
  }

  await addBlogVote(slug, visitorId, type === "down" ? "down" : "up");
  revalidatePath(`/blog/${slug}`);
}

export async function handleBlogComment(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim();
  const markdown = String(formData.get("markdown") ?? "").trim();
  const visitorId = String(formData.get("visitorId") ?? "").trim();

  if (!slug || !visitorId) {
    return;
  }

  await addBlogComment(slug, {
    username,
    visitorId,
    markdown,
  });
  revalidatePath(`/blog/${slug}`);
}
