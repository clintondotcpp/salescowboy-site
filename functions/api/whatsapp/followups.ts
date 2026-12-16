// Automated Follow-Up Processor (triggered by Cron secret OR Admin Dashboard button)
import {
  addHoursIso,
  ensureWhatsappTables,
  generateGeminiSalesReply,
  sendWhatsAppText,
  type WhatsAppEnv,
  type WhatsAppLead,
  type WhatsAppMessage,
} from "../../lib/whatsapp-ai";

const CORS_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Cron-Secret",
};

async function isAuthorized(request: Request, env: WhatsAppEnv): Promise<boolean> {
  // 1. Check Cron Secret header or query param
  const url = new URL(request.url);
  const cronHeader = request.headers.get("X-Cron-Secret") || url.searchParams.get("secret");
  const expectedSecret = env.CRON_SECRET || "salescowboy-followup-cron-2026";
  if (cronHeader && cronHeader === expectedSecret) {
    return true;
  }

  // 2. Check Admin Bearer session token
  const authHeader = request.headers.get("Authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    const session = await env.DB.prepare(
      "SELECT user_id FROM sessions WHERE token = ? AND expires_at > ?"
    )
      .bind(token, new Date().toISOString())
      .first();
    if (session) return true;
  }

  return false;
}

export async function onRequest(context: EventContext<WhatsAppEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, error: "Use POST" }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  try {
    await ensureWhatsappTables(env.DB);

    const allowed = await isAuthorized(request, env);
    if (!allowed) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: CORS_HEADERS,
      });
    }

    const nowIso = new Date().toISOString();

    // Find up to 15 due leads where AI is enabled, not won/archived, and under 3 follow-ups
    const dueRes = await env.DB.prepare(
      `SELECT * FROM whatsapp_leads
       WHERE ai_enabled = 1
         AND stage NOT IN ('won', 'archived')
         AND followup_count < 3
         AND next_followup_at IS NOT NULL
         AND next_followup_at <= ?
       ORDER BY next_followup_at ASC
       LIMIT 15`
    )
      .bind(nowIso)
      .all<WhatsAppLead>();

    const dueLeads = dueRes.results || [];
    const results: { leadId: number; phone: string; followupNumber: number; sent: boolean; error?: string }[] = [];

    for (const lead of dueLeads) {
      const historyRes = await env.DB.prepare(
        "SELECT * FROM whatsapp_messages WHERE lead_id = ? ORDER BY id ASC LIMIT 20"
      )
        .bind(lead.id)
        .all<WhatsAppMessage>();

      const nextCount = (lead.followup_count || 0) + 1;
      const ai = await generateGeminiSalesReply(env, lead, historyRes.results || [], {
        isFollowup: true,
        followupNumber: nextCount,
      });

      const sendRes = await sendWhatsAppText(env, lead.phone, ai.reply);
      const sentIso = new Date().toISOString();

      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'outbound', 'followup', ?, ?)`
      )
        .bind(lead.id, sendRes.messageId || null, ai.reply, sentIso)
        .run();

      // Schedule next follow-up: #1 -> +20h, #2 -> +48h, #3 -> stop (NULL)
      const nextFollowup =
        nextCount === 1 ? addHoursIso(20) : nextCount === 2 ? addHoursIso(48) : null;

      await env.DB.prepare(
        `UPDATE whatsapp_leads
         SET followup_count = ?,
             last_outbound_at = ?,
             next_followup_at = ?,
             updated_at = ?
         WHERE id = ?`
      )
        .bind(nextCount, sentIso, nextFollowup, sentIso, lead.id)
        .run();

      results.push({
        leadId: lead.id,
        phone: lead.phone,
        followupNumber: nextCount,
        sent: sendRes.sent,
        error: sendRes.error,
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        processed: results.length,
        results,
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Follow-up runner failed" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

