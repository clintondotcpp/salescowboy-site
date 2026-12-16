// Meta WhatsApp Cloud API Webhook (GET verification + POST incoming messages -> Gemini AI auto-reply)
import {
  addHoursIso,
  ensureWhatsappTables,
  generateGeminiSalesReply,
  sendWhatsAppText,
  type WhatsAppEnv,
  type WhatsAppLead,
  type WhatsAppMessage,
} from "../../lib/whatsapp-ai";

export async function onRequestGet(context: EventContext<WhatsAppEnv, any, any>) {
  const { request, env } = context;
  const url = new URL(request.url);

  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  const expectedToken = env.WHATSAPP_VERIFY_TOKEN || "salescowboy-wa-verify-2026";

  if (mode === "subscribe" && token === expectedToken && challenge) {
    return new Response(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }

  return new Response("Forbidden: Invalid WhatsApp verify token", { status: 403 });
}

export async function onRequestPost(context: EventContext<WhatsAppEnv, any, any>) {
  const { request, env } = context;

  try {
    const body: any = await request.json();
    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const messages = value?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      // Status updates (sent/delivered/read) — acknowledge immediately
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    await ensureWhatsappTables(env.DB);

    const contacts = value?.contacts || [];
    const profileName = contacts?.[0]?.profile?.name || "";

    for (const msg of messages) {
      const waMessageId = String(msg?.id || "");
      const fromPhone = String(msg?.from || "").replace(/[^\d]/g, "");
      if (!fromPhone) continue;

      // Extract text (handles text, interactive button replies, or media captions)
      const textBody =
        msg?.text?.body ||
        msg?.interactive?.button_reply?.title ||
        msg?.interactive?.list_reply?.title ||
        msg?.image?.caption ||
        msg?.document?.caption ||
        (msg?.type ? `[Sent ${msg.type}]` : "");

      if (!textBody.trim()) continue;

      // Deduplicate Meta webhook retries
      if (waMessageId) {
        const exists = await env.DB.prepare(
          "SELECT id FROM whatsapp_messages WHERE wa_message_id = ?"
        )
          .bind(waMessageId)
          .first();
        if (exists) continue;
      }

      const nowIso = new Date().toISOString();

      // Upsert lead
      let lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
        .bind(fromPhone)
        .first<WhatsAppLead>();

      if (!lead) {
        await env.DB.prepare(
          `INSERT INTO whatsapp_leads (phone, name, stage, ai_enabled, followup_count, last_inbound_at, created_at, updated_at)
           VALUES (?, ?, 'new', 1, 0, ?, ?, ?)`
        )
          .bind(fromPhone, profileName, nowIso, nowIso, nowIso)
          .run();

        lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
          .bind(fromPhone)
          .first<WhatsAppLead>();
      } else {
        // Customer replied: reset followup_count so future follow-ups start fresh
        await env.DB.prepare(
          `UPDATE whatsapp_leads
           SET name = CASE WHEN name = '' THEN ? ELSE name END,
               followup_count = 0,
               last_inbound_at = ?,
               next_followup_at = NULL,
               updated_at = ?
           WHERE id = ?`
        )
          .bind(profileName, nowIso, nowIso, lead.id)
          .run();
      }

      if (!lead) continue;

      // Save inbound message
      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'inbound', 'customer', ?, ?)`
      )
        .bind(lead.id, waMessageId || null, textBody.trim(), nowIso)
        .run();

      // If human took over (ai_enabled = 0), stop here without auto-replying
      if (lead.ai_enabled === 0) {
        continue;
      }

      // Fetch recent conversation history
      const historyRes = await env.DB.prepare(
        "SELECT * FROM whatsapp_messages WHERE lead_id = ? ORDER BY id ASC LIMIT 20"
      )
        .bind(lead.id)
        .all<WhatsAppMessage>();

      // Generate Gemini AI reply
      const ai = await generateGeminiSalesReply(env, lead, historyRes.results || []);

      // Send reply via Meta WhatsApp Cloud API
      const sendRes = await sendWhatsAppText(env, fromPhone, ai.reply);

      const replyIso = new Date().toISOString();
      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'outbound', 'ai', ?, ?)`
      )
        .bind(lead.id, sendRes.messageId || null, ai.reply, replyIso)
        .run();

      // Schedule Follow-Up #1 in 2 hours unless deal is won/archived
      const shouldFollowUp =
        ai.should_schedule_followup !== false &&
        ai.stage !== "won" &&
        ai.stage !== "archived";
      const nextFollowup = shouldFollowUp ? addHoursIso(2) : null;

      await env.DB.prepare(
        `UPDATE whatsapp_leads
         SET service_interest = ?,
             business_name = ?,
             budget_range = ?,
             stage = ?,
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
          replyIso,
          nextFollowup,
          replyIso,
          lead.id
        )
        .run();
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("WhatsApp webhook error:", error);
    // Always return 200 to Meta on internal errors to avoid infinite webhook retry storms
    return new Response(JSON.stringify({ ok: false, error: error?.message || "Webhook error" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}

