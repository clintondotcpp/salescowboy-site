// Meta WhatsApp Cloud API Webhook:
// - GET verification handshake
// - POST incoming messages -> 1-Tap Opt-Out compliance, Gemini AI reply, AI Snooze & Cloudflare Workflow trigger
// - POST status updates -> Meta Template Pacing / Paused warning capture
import {
  addHoursIso,
  ensureWhatsappTables,
  generateGeminiSalesReply,
  isOptOutMessage,
  sendWhatsAppText,
  triggerFollowupWorkflow,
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

    await ensureWhatsappTables(env.DB);

    // 1. Capture Meta Template Pacing / Pause warnings from status webhooks
    const statuses = value?.statuses;
    if (Array.isArray(statuses) && statuses.length > 0) {
      for (const st of statuses) {
        const errors = st?.errors;
        if (Array.isArray(errors) && errors.length > 0) {
          const code = String(errors[0]?.code || "");
          const title = String(errors[0]?.title || errors[0]?.message || "");
          // Meta template paused (132015), disabled (132016), or ecosystem pacing (131049)
          if (["132015", "132016", "131049", "130472"].includes(code)) {
            const alertMsg = `Meta Warning (${code}): ${title} at ${new Date().toISOString()}`;
            await env.DB.prepare(
              `INSERT INTO whatsapp_settings (key, value, updated_at)
               VALUES ('template_pacing_alert', ?, ?)
               ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
            )
              .bind(alertMsg, new Date().toISOString())
              .run();
          }
          if (st?.id) {
            await env.DB.prepare(
              `UPDATE whatsapp_broadcast_logs
               SET status = 'failed', error_code = ?, error_message = ?
               WHERE wa_message_id = ?`
            )
              .bind(code, title, String(st.id))
              .run();
          }
        }
      }
      if (!Array.isArray(value?.messages) || value.messages.length === 0) {
        return new Response(JSON.stringify({ ok: true, statusesProcessed: statuses.length }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    const messages = value?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const contacts = value?.contacts || [];
    const profileName = contacts?.[0]?.profile?.name || "";

    for (const msg of messages) {
      const waMessageId = String(msg?.id || "");
      const fromPhone = String(msg?.from || "").replace(/[^\d]/g, "");
      if (!fromPhone) continue;

      // Capture text, Quick Reply button clicks ("Stop / Not Interested"), or media captions
      const textBody =
        msg?.button?.text ||
        msg?.button?.payload ||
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

      // Upsert lead (inbound message counts as explicit opt-in)
      let lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
        .bind(fromPhone)
        .first<WhatsAppLead>();

      if (!lead) {
        await env.DB.prepare(
          `INSERT INTO whatsapp_leads (phone, name, stage, ai_enabled, opted_in, opt_in_source, opted_out, followup_count, last_inbound_at, created_at, updated_at)
           VALUES (?, ?, 'new', 1, 1, 'whatsapp_inbound', 0, 0, ?, ?, ?)`
        )
          .bind(fromPhone, profileName, nowIso, nowIso, nowIso)
          .run();

        lead = await env.DB.prepare("SELECT * FROM whatsapp_leads WHERE phone = ?")
          .bind(fromPhone)
          .first<WhatsAppLead>();
      }

      if (!lead) continue;

      // Save inbound message
      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'inbound', 'customer', ?, ?)`
      )
        .bind(lead.id, waMessageId || null, textBody.trim(), nowIso)
        .run();

      // 2. 1-TAP OPT-OUT COMPLIANCE ("Stop" / "Not Interested" button or keyword)
      if (isOptOutMessage(textBody)) {
        const confirmText =
          "Understood! You have been opted out of Sales Cowboy follow-ups and broadcasts. Feel free to message us anytime if you ever need help.";
        const sendRes = await sendWhatsAppText(env, fromPhone, confirmText);
        const replyIso = new Date().toISOString();

        await env.DB.prepare(
          `UPDATE whatsapp_leads
           SET opted_out = 1,
               opted_out_at = ?,
               ai_enabled = 0,
               next_followup_at = NULL,
               snooze_until = NULL,
               stage = 'archived',
               last_inbound_at = ?,
               last_outbound_at = ?,
               updated_at = ?
           WHERE id = ?`
        )
          .bind(replyIso, nowIso, replyIso, replyIso, lead.id)
          .run();

        await env.DB.prepare(
          `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
           VALUES (?, ?, 'outbound', 'ai', ?, ?)`
        )
          .bind(lead.id, sendRes.messageId || null, confirmText, replyIso)
          .run();

        continue;
      }

      // Customer replied normally: reset followup_count & re-confirm opt-in
      await env.DB.prepare(
        `UPDATE whatsapp_leads
         SET name = CASE WHEN name = '' THEN ? ELSE name END,
             opted_in = 1,
             opted_out = 0,
             followup_count = 0,
             last_inbound_at = ?,
             next_followup_at = NULL,
             snooze_until = NULL,
             updated_at = ?
         WHERE id = ?`
      )
        .bind(profileName, nowIso, nowIso, lead.id)
        .run();

      // If human took over (ai_enabled = 0), log inbound and stop here
      if (lead.ai_enabled === 0) {
        continue;
      }

      const historyRes = await env.DB.prepare(
        "SELECT * FROM whatsapp_messages WHERE lead_id = ? ORDER BY id ASC LIMIT 20"
      )
        .bind(lead.id)
        .all<WhatsAppMessage>();

      // Generate Gemini AI reply + extract CRM fields + detect AI Snooze
      const ai = await generateGeminiSalesReply(env, lead, historyRes.results || []);
      const sendRes = await sendWhatsAppText(env, fromPhone, ai.reply);
      const replyIso = new Date().toISOString();

      await env.DB.prepare(
        `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
         VALUES (?, ?, 'outbound', 'ai', ?, ?)`
      )
        .bind(lead.id, sendRes.messageId || null, ai.reply, replyIso)
        .run();

      // Trigger Cloudflare Workflow (either AI Snooze OR 0-60 day follow-up sequence)
      const isSnooze = Boolean(ai.snooze_days && ai.snooze_days > 0);
      const shouldSchedule =
        (isSnooze || ai.should_schedule_followup !== false) &&
        ai.stage !== "won" &&
        ai.stage !== "archived";

      let workflowInstanceId = lead.workflow_instance_id || "";
      let snoozeUntil: string | null = null;
      let nextFollowup: string | null = null;

      if (shouldSchedule) {
        if (isSnooze && ai.snooze_days) {
          snoozeUntil = addHoursIso(ai.snooze_days * 24);
          nextFollowup = snoozeUntil;
          workflowInstanceId =
            (await triggerFollowupWorkflow(env, {
              leadId: lead.id,
              phone: fromPhone,
              mode: "snooze",
              startedAt: replyIso,
              snoozeDays: ai.snooze_days,
              snoozeReason: ai.snooze_reason || ai.service_interest || "your project",
            })) || workflowInstanceId;
        } else {
          nextFollowup = addHoursIso(4);
          workflowInstanceId =
            (await triggerFollowupWorkflow(env, {
              leadId: lead.id,
              phone: fromPhone,
              mode: "sequence",
              startedAt: replyIso,
            })) || workflowInstanceId;
        }
      }

      await env.DB.prepare(
        `UPDATE whatsapp_leads
         SET service_interest = ?,
             business_name = ?,
             budget_range = ?,
             stage = ?,
             last_outbound_at = ?,
             next_followup_at = ?,
             snooze_until = ?,
             workflow_instance_id = ?,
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
          snoozeUntil,
          workflowInstanceId,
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
    return new Response(JSON.stringify({ ok: false, error: error?.message || "Webhook error" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}
