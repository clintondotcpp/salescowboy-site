// Initialize Paystack Transaction for Ebook Purchase
import { EBOOK_CORS, ensureEbookTables, type EbookEnv, type EbookRow } from "../../lib/ebooks";

export async function onRequest(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: EBOOK_CORS });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, error: "Use POST" }), {
      status: 405,
      headers: EBOOK_CORS,
    });
  }

  try {
    await ensureEbookTables(env.DB);

    if (!env.PAYSTACK_SECRET_KEY) {
      return new Response(
        JSON.stringify({ success: false, error: "Paystack secret key is not configured on server" }),
        { status: 500, headers: EBOOK_CORS }
      );
    }

    const body: any = await request.json();
    const ebookId = Number(body.ebook_id || 0);
    const customerName = String(body.name || "").trim();
    const customerEmail = String(body.email || "").trim().toLowerCase();
    const customerPhone = String(body.phone || "").trim();

    if (!ebookId || !customerName || !customerEmail || !customerEmail.includes("@")) {
      return new Response(
        JSON.stringify({ success: false, error: "Valid name, email, and ebook selection are required" }),
        { status: 400, headers: EBOOK_CORS }
      );
    }

    const ebook = await env.DB.prepare(
      "SELECT * FROM ebooks WHERE id = ? AND status = 'published'"
    )
      .bind(ebookId)
      .first<EbookRow>();

    if (!ebook) {
      return new Response(JSON.stringify({ success: false, error: "Ebook not found" }), {
        status: 404,
        headers: EBOOK_CORS,
      });
    }

    const reference = `SCB-EBK-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const origin = new URL(request.url).origin;
    const callbackUrl = `${origin}/shop/${encodeURIComponent(ebook.slug)}/?reference=${encodeURIComponent(reference)}`;

    // Initialize Paystack Checkout (amount in kobo = NGN * 100)
    const psRes = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: customerEmail,
        amount: ebook.price_ngn * 100,
        currency: "NGN",
        reference,
        callback_url: callbackUrl,
        metadata: {
          ebook_id: ebook.id,
          ebook_title: ebook.title,
          customer_name: customerName,
          customer_phone: customerPhone,
          source: "salescowboy-ebook-shop",
        },
      }),
    });

    const psData: any = await psRes.json();
    if (!psRes.ok || !psData?.status || !psData?.data?.authorization_url) {
      return new Response(
        JSON.stringify({
          success: false,
          error: psData?.message || "Could not initialize Paystack checkout",
        }),
        { status: 502, headers: EBOOK_CORS }
      );
    }

    // Record pending order in D1
    await env.DB.prepare(
      `INSERT INTO ebook_orders (reference, ebook_id, customer_name, customer_email, customer_phone, amount_ngn, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`
    )
      .bind(
        reference,
        ebook.id,
        customerName,
        customerEmail,
        customerPhone,
        ebook.price_ngn,
        new Date().toISOString()
      )
      .run();

    return new Response(
      JSON.stringify({
        success: true,
        reference,
        authorization_url: psData.data.authorization_url,
      }),
      { status: 200, headers: EBOOK_CORS }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Checkout initialization failed" }),
      { status: 500, headers: EBOOK_CORS }
    );
  }
}

