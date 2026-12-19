// Secure Token-Gated Ebook PDF Download from Cloudflare R2
import { ensureEbookTables, type EbookEnv } from "../../lib/ebooks";

export async function onRequestGet(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;
  const url = new URL(request.url);
  const token = String(url.searchParams.get("token") || "").trim();

  if (!token) {
    return new Response("Missing download token", { status: 400 });
  }

  try {
    await ensureEbookTables(env.DB);

    const order = await env.DB.prepare(
      `SELECT o.*, e.title as ebook_title, e.file_r2_key, e.file_name
       FROM ebook_orders o
       JOIN ebooks e ON o.ebook_id = e.id
       WHERE o.download_token = ? AND o.status = 'paid'`
    )
      .bind(token)
      .first<any>();

    if (!order) {
      return new Response("Invalid or unpaid download token", { status: 403 });
    }

    if ((order.download_count || 0) >= (order.max_downloads || 5)) {
      return new Response(
        "Download limit reached for this link. Contact hello@salescowboy.com.ng with your order reference for assistance.",
        { status: 403 }
      );
    }

    if (!order.file_r2_key) {
      return new Response(
        "Payment verified! Your ebook PDF is being finalized — please WhatsApp +234 810 493 3232 with reference " +
          order.reference +
          " for immediate delivery.",
        { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    const obj = await env.BUCKET.get(order.file_r2_key);
    if (!obj) {
      return new Response("Ebook file not found in storage", { status: 404 });
    }

    await env.DB.prepare(
      "UPDATE ebook_orders SET download_count = download_count + 1 WHERE id = ?"
    )
      .bind(order.id)
      .run();

    const downloadName = order.file_name || `${order.ebook_title.replace(/[^a-z0-9]/gi, "-")}.pdf`;
    return new Response(obj.body, {
      status: 200,
      headers: {
        "Content-Type": obj.httpMetadata?.contentType || "application/pdf",
        "Content-Disposition": `attachment; filename="${downloadName}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error: any) {
    return new Response(error?.message || "Download failed", { status: 500 });
  }
}

