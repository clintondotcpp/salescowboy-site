// Admin API for WhatsApp AI Inbox in /dashboard (list leads, view thread, pause/resume AI, manual reply, test simulator)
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
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

async function verifyAdmin(request: Request, env: WhatsAppEnv): Promise<boolean> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.substring(7);
  const session = await env.DB.prepare(
    "SELECT user_id FROM sessions WHERE token = ? AND expires_at > ?"
  )
    .bind(token, new Date().toISOString())
    .first();
  return Boolean(session);
}

export async function onRequest(context: EventContext<WhatsAppEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  try {
    await ensureWhatsappTables(env.DB);

    const authed = await verifyAdmin(request, env);
    if (!authed) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: CORS_HEADERS,
      });
    }

    const url = new URL(request.url);

    // GET: list leads + optional messages for lead_id + secret status
    if (request.method === "GET") {
      const leadId = url.searchParams.get("lead_id");

      const leadsRes = await env.DB.prepare(
        "SELECT * FROM whatsapp_leads ORDER BY updated_at DESC LIMIT 100"
      ).all<WhatsAppLead>();

      let messages: WhatsAppMessage[] = [];
      if (leadId) {
        const msgRes = await env.DB.prepare(
          "SELECT * FROM whatsapp_messages WHERE lead_id = ? ORDER BY id ASC LIMIT 100"
        )
          .bind(Number(leadId))
          .all<WhatsAppMessage>();
        messages = msgRes.results || [];
      }

      return new Response(
        JSON.stringify({
          success: true,
          leads: leadsRes.results || [],
          messages,
          config: {
            geminiConfigured: Boolean(env.GEMINI_API_KEY),
            whatsappTokenConfigured: Boolean(env.WHATSAPP_ACCESS_TOKEN),
            phoneNumberIdConfigured: Boolean(env.WHATSAPP_PHONE_NUMBER_ID),
            webhookUrl: "https://salescowboy.com.ng/api/whatsapp/webhook",
            verifyTokenHint: env.WHATSAPP_VERIFY_TOKEN ? "Custom env set" : "salescowboy-wa-verify-2026",
          },
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // POST: either manual human reply OR test-simulate an inbound customer message with Gemini
    if (request.method === "POST") {
      const body: any = await request.json();
      const action = body.action || "reply";

      if (action === "simulate") {
        const phone = String(body.phone || "2348000000000").replace(/[^\d]/g, "");
        const name = String(body.name || "Test Prospect");
        const messageText = String(body.message || "").trim();
        if (!messageText) {
          return new Response(JSON.stringify({ success: false, error: "Message is required" }), {
            status: 400,
            headers: CORS_HEADERS,
          });
        }

        const nowIso = new Date().toISOString();
        let lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
          .bind(phone)
          .first<WhatsAppLead>();

        if (!lead) {
          await env.DB.prepare(
            `INSERT INTO whatsapp_leads (phone, name, stage, ai_enabled, followup_count, last_inbound_at, created_at, updated_at)
             VALUES (?, ?, 'new', 1, 0, ?, ?, ?)`
          )
            .bind(phone, name, nowIso, nowIso, nowIso)
            .run();
          lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
            .bind(phone)
            .first<WhatsAppLead>();
        }

        if (!lead) throw new Error("Failed to create test lead");

        await env.DB.prepare(
          `INSERT INTO whatsapp_messages (lead_id, direction, sender, body, created_at)
           VALUES (?, 'inbound', 'customer', ?, ?)`
        )
          .bind(lead.id, messageText, nowIso)
          .run();

        const historyRes = await env.DB.prepare(
          "SELECT * FROM whatsapp_messages WHERE lead_id = ? ORDER BY id ASC LIMIT 20"
        )
          .bind(lead.id)
          .all<WhatsAppMessage>();

        const ai = await generateGeminiSalesReply(env, lead, historyRes.results || []);
        const replyIso = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO whatsapp_messages (lead_id, direction, sender, body, created_at)
           VALUES (?, 'outbound', 'ai', ?, ?)`
        )
          .bind(lead.id, ai.reply, replyIso)
          .run();

        await env.DB.prepare(
          `UPDATE whatsapp_leads
           SET service_interest = ?,
               business_name = ?,
               budget_range = ?,
               stage = ?,
               last_inbound_at = ?,
               last_outbound_at = ?,
               next_followup_at = ?,
               updated_at = ?
           WHERE id = ?`
        )
          .bind(
            ai.service_interest || lead.service_interest || "",
            ai.business_name || lead.business_name || "",
            ai.budget_range || lead.budget_range || "",
            ai.stage || lead.stage || "qualifying",
            nowIso,
            replyIso,
            addHoursIso(2),
            replyIso,
            lead.id
          )
          .run();

        return new Response(
          JSON.stringify({ success: true, leadId: lead.id, ai }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      // Manual human reply from /dashboard
      const leadId = Number(body.lead_id);
      const text = String(body.message || "").trim();
      if (!leadId || !text) {
        return new Response(JSON.stringify({ success: false, error: "lead_id and message required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      const lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE id = ?")
        .bind(leadId)
        .first<WhatsAppLead>();
      if (!lead) {
        return new Response(JSON.stringify({ success: false, error: "Lead not found" }), {
          status: 404,
          headers: CORS_HEADERS,
        });
      }

      const sendRes = await sendWhatsAppText(env, lead.phone, text);
      const nowIso = new Date().toISOString();

      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'outbound', 'human', ?, ?)`
      )
        .bind(lead.id, sendRes.messageId || null, text, nowIso)
        .run();

      await env.DB.prepare(
        "UPDATE whatsapp_leads SET last_outbound_at = ?, updated_at = ? WHERE id = ?"
      )
        .bind(nowIso, nowIso, lead.id)
        .run();

      return new Response(
        JSON.stringify({ success: true, whatsappDelivered: sendRes.sent, whatsappError: sendRes.error }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // PATCH: toggle ai_enabled, update stage, notes, or next_followup_at
    if (request.method === "PATCH") {
      const body: any = await request.json();
      const leadId = Number(body.id);
      if (!leadId) {
        return new Response(JSON.stringify({ success: false, error: "Lead id required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      const updates: string[] = [];
      const values: any[] = [];

      if (typeof body.ai_enabled === "boolean" || typeof body.ai_enabled === "number") {
        updates.push("ai_enabled = ?");
        values.push(body.ai_enabled ? 1 : 0);
      }
      if (typeof body.stage === "string") {
        updates.push("stage = ?");
        values.push(body.stage);
      }
      if (typeof body.notes === "string") {
        updates.push("notes = ?");
        values.push(body.notes);
      }
      if (body.next_followup_at !== undefined) {
        updates.push("next_followup_at = ?");
        values.push(body.next_followup_at);
      }

      if (updates.length === 0) {
        return new Response(JSON.stringify({ success: false, error: "No fields to update" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      updates.push("updated_at = ?");
      values.push(new Date().toISOString());
      values.push(leadId);

      await env.DB.prepare(`UPDATE whatsapp_leads SET ${updates.join(", ")} WHERE id = ?`)
        .bind(...values)
        .run();

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: CORS_HEADERS,
      });
    }

    // DELETE: remove a lead and its messages
    if (request.method === "DELETE") {
      const id = Number(url.searchParams.get("id"));
      if (!id) {
        return new Response(JSON.stringify({ success: false, error: "id required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }
      await env.DB.prepare("DELETE FROM whatsapp_messages WHERE lead_id = ?").bind(id).run();
      await env.DB.prepare("DELETE FROM whatsapp_leads WHERE id = ?").bind(id).run();
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: CORS_HEADERS,
      });
    }

    return new Response(JSON.stringify({ success: false, error: "Method not allowed" }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Server error" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

