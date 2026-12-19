// Serve uploaded Ebook Cover Images from Cloudflare R2
import type { EbookEnv } from "../../lib/ebooks";

export async function onRequestGet(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;
  const url = new URL(request.url);
  const key = String(url.searchParams.get("key") || "").trim();

  if (!key || !key.startsWith("ebooks/covers/")) {
    return new Response("Invalid cover key", { status: 400 });
  }

  const obj = await env.BUCKET.get(key);
  if (!obj) {
    return new Response("Cover not found", { status: 404 });
  }

  return new Response(obj.body, {
    status: 200,
    headers: {
      "Content-Type": obj.httpMetadata?.contentType || "image/jpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

