// Admin Ebook Orders & Revenue Summary API
import { EBOOK_CORS, ensureEbookTables, verifyAdminSession, type EbookEnv } from "../../lib/ebooks";

export async function onRequest(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: EBOOK_CORS });
  }

  try {
    await ensureEbookTables(env.DB);
    if (!(await verifyAdminSession(request, env.DB))) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: EBOOK_CORS,
      });
    }

    const ordersRes = await env.DB.prepare(
      `SELECT o.*, e.title as ebook_title
       FROM ebook_orders o
       LEFT JOIN ebooks e ON o.ebook_id = e.id
       ORDER BY o.id DESC
       LIMIT 100`
    ).all();

    const revenueRow = await env.DB.prepare(
      "SELECT COALESCE(SUM(amount_ngn), 0) as total_ngn, COUNT(*) as paid_count FROM ebook_orders WHERE status = 'paid'"
    ).first<{ total_ngn: number; paid_count: number }>();

    return new Response(
      JSON.stringify({
        success: true,
        orders: ordersRes.results || [],
        summary: {
          totalRevenueNgn: revenueRow?.total_ngn || 0,
          paidOrdersCount: revenueRow?.paid_count || 0,
        },
      }),
      { status: 200, headers: EBOOK_CORS }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Failed to load orders" }),
      { status: 500, headers: EBOOK_CORS }
    );
  }
}

