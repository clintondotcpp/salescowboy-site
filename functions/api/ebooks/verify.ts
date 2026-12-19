// Verify Paystack Payment & Issue Secure R2 Ebook Download Token (+ Paystack Webhook POST)
import { EBOOK_CORS, ensureEbookTables, type EbookEnv } from "../../lib/ebooks";

async function markOrderPaid(env: EbookEnv, reference: string) {
  const order = await env.DB.prepare(
    `SELECT o.*, e.title as ebook_title, e.file_r2_key, e.file_name
     FROM ebook_orders o
     JOIN ebooks e ON o.ebook_id = e.id
     WHERE o.reference = ?`
  )
    .bind(reference)
    .first<any>();

  if (!order) return null;

  if (order.status === "paid" && order.download_token) {
    return order;
  }

  const downloadToken = crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");
  const nowIso = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE ebook_orders
     SET status = 'paid', download_token = ?, paid_at = ?
     WHERE id = ?`
  )
    .bind(downloadToken, nowIso, order.id)
    .run();

  await env.DB.prepare(
    "UPDATE ebooks SET downloads_count = downloads_count + 1 WHERE id = ?"
  )
    .bind(order.ebook_id)
    .run();

  return {
    ...order,
    status: "paid",
    download_token: downloadToken,
    paid_at: nowIso,
  };
}

export async function onRequest(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: EBOOK_CORS });
  }

  try {
    await ensureEbookTables(env.DB);

    // GET ?reference=... (called automatically when buyer returns from Paystack)
    if (request.method === "GET") {
      const url = new URL(request.url);
      const reference = String(url.searchParams.get("reference") || "").trim();
      if (!reference) {
        return new Response(JSON.stringify({ success: false, error: "reference required" }), {
          status: 400,
          headers: EBOOK_CORS,
        });
      }

      if (!env.PAYSTACK_SECRET_KEY) {
        return new Response(
          JSON.stringify({ success: false, error: "Paystack secret key missing" }),
          { status: 500, headers: EBOOK_CORS }
        );
      }

      // Verify transaction directly with Paystack
      const verifyRes = await fetch(
        `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
        {
          headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` },
        }
      );
      const verifyData: any = await verifyRes.json();

      if (!verifyRes.ok || !verifyData?.status || verifyData?.data?.status !== "success") {
        return new Response(
          JSON.stringify({
            success: false,
            status: verifyData?.data?.status || "failed",
            error: verifyData?.message || "Payment not verified yet",
          }),
          { status: 402, headers: EBOOK_CORS }
        );
      }

      const paidOrder = await markOrderPaid(env, reference);
      if (!paidOrder) {
        return new Response(JSON.stringify({ success: false, error: "Order record not found" }), {
          status: 404,
          headers: EBOOK_CORS,
        });
      }

      return new Response(
        JSON.stringify({
          success: true,
          order: {
            reference: paidOrder.reference,
            ebook_title: paidOrder.ebook_title,
            customer_name: paidOrder.customer_name,
            customer_email: paidOrder.customer_email,
            amount_ngn: paidOrder.amount_ngn,
            has_file: Boolean(paidOrder.file_r2_key),
            download_url: `/api/ebooks/download?token=${encodeURIComponent(paidOrder.download_token)}`,
            remaining_downloads: Math.max(
              (paidOrder.max_downloads || 5) - (paidOrder.download_count || 0),
              0
            ),
          },
        }),
        { status: 200, headers: EBOOK_CORS }
      );
    }

    // POST: Paystack Webhook (charge.success)
    if (request.method === "POST") {
      const rawBody = await request.text();
      const signature = request.headers.get("x-paystack-signature") || "";

      if (env.PAYSTACK_SECRET_KEY && signature) {
        const key = await crypto.subtle.importKey(
          "raw",
          new TextEncoder().encode(env.PAYSTACK_SECRET_KEY),
          { name: "HMAC", hash: "SHA-512" },
          false,
          ["sign"]
        );
        const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
        const expectedHex = Array.from(new Uint8Array(sigBuf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        if (expectedHex !== signature) {
          return new Response("Invalid signature", { status: 401 });
        }
      }

      const event = JSON.parse(rawBody);
      if (event?.event === "charge.success" && event?.data?.reference) {
        await markOrderPaid(env, String(event.data.reference));
      }

      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: EBOOK_CORS,
      });
    }

    return new Response(JSON.stringify({ success: false, error: "Method not allowed" }), {
      status: 405,
      headers: EBOOK_CORS,
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Verification failed" }),
      { status: 500, headers: EBOOK_CORS }
    );
  }
}

