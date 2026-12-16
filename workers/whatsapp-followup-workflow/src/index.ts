import { WorkflowEntrypoint, WorkflowEvent, WorkflowStep } from "cloudflare:workers";

export interface WorkflowEnv {
  DB: D1Database;
  LEAD_FOLLOWUP_WORKFLOW: Workflow;
  GEMINI_API_KEY?: string;
  WHATSAPP_ACCESS_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  WORKFLOW_SECRET?: string;
}

export interface LeadFollowupParams {
  leadId: number;
  phone: string;
  mode: "sequence" | "snooze";
  startedAt: string;
  snoozeDays?: number;
  snoozeReason?: string;
  templateName?: string;
}

interface LeadRow {
  id: number;
  phone: string;
  name: string;
  business_name: string;
  service_interest: string;
  stage: string;
  ai_enabled: number;
  opted_in: number;
  opted_out: number;
  followup_count: number;
  last_inbound_at: string | null;
}

async function sendTemplateMessage(
  env: WorkflowEnv,
  toPhone: string,
  templateName: string,
  bodyParams: string[]
): Promise<{ sent: boolean; messageId?: string; error?: string }> {
  if (!env.WHATSAPP_ACCESS_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID) {
    return { sent: false, error: "Meta WhatsApp credentials not configured" };
  }
  const cleanPhone = toPhone.replace(/[^\d]/g, "");
  const res = await fetch(
    `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          components:
            bodyParams.length > 0
              ? [
                  {
                    type: "body",
                    parameters: bodyParams.map((p) => ({ type: "text", text: p })),
                  },
                ]
              : [],
        },
      }),
    }
  );
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { sent: false, error: data?.error?.message || `HTTP ${res.status}` };
  }
  return { sent: true, messageId: data?.messages?.[0]?.id };
}

async function sendFreeformText(
  env: WorkflowEnv,
  toPhone: string,
  text: string
): Promise<{ sent: boolean; messageId?: string; error?: string }> {
  if (!env.WHATSAPP_ACCESS_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID) {
    return { sent: false, error: "Meta WhatsApp credentials not configured" };
  }
  const cleanPhone = toPhone.replace(/[^\d]/g, "");
  const res = await fetch(
    `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "text",
        text: { preview_url: true, body: text },
      }),
    }
  );
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { sent: false, error: data?.error?.message || `HTTP ${res.status}` };
  }
  return { sent: true, messageId: data?.messages?.[0]?.id };
}

async function generateShortGeminiNudge(
  env: WorkflowEnv,
  lead: LeadRow,
  label: string
): Promise<string> {
  const fallback = `Hi ${lead.name || "there"}, just checking in from Sales Cowboy Marketing Solutions regarding ${
    lead.service_interest || "your project"
  }. Would you like us to send over a quick timeline or proposal?`;

  if (!env.GEMINI_API_KEY) return fallback;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        env.GEMINI_API_KEY
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Write a friendly, concise 2-sentence WhatsApp follow-up (${label}) from Sales Cowboy Marketing Solutions to ${
                    lead.name || "a prospect"
                  } about "${lead.service_interest || "their digital project"}". Keep it warm, low-pressure, and end with a simple yes/no question.`,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.45, maxOutputTokens: 160 },
        }),
      }
    );
    if (!res.ok) return fallback;
    const data: any = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || fallback;
  } catch {
    return fallback;
  }
}

export class LeadFollowupWorkflow extends WorkflowEntrypoint<WorkflowEnv, LeadFollowupParams> {
  private async checkEligible(leadId: number, startedAt: string): Promise<LeadRow | null> {
    const lead = await this.env.DB.prepare("SELECT * FROM whatsapp_leads WHERE id = ?")
      .bind(leadId)
      .first<LeadRow>();
    if (!lead) return null;
    if (lead.opted_out === 1 || lead.opted_in === 0) return null;
    if (lead.ai_enabled === 0) return null;
    if (lead.stage === "won" || lead.stage === "archived") return null;
    // Stop sequence if customer sent a newer inbound message after this workflow started
    if (lead.last_inbound_at && lead.last_inbound_at > startedAt) return null;
    return lead;
  }

  private async logOutboundAndIncrement(
    lead: LeadRow,
    body: string,
    templateName: string,
    sendRes: { sent: boolean; messageId?: string; error?: string }
  ) {
    const nowIso = new Date().toISOString();
    const dateUtc = nowIso.slice(0, 10);

    await this.env.DB.prepare(
      `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
       VALUES (?, ?, 'outbound', 'followup', ?, ?)`
    )
      .bind(lead.id, sendRes.messageId || null, body, nowIso)
      .run();

    await this.env.DB.prepare(
      `INSERT INTO whatsapp_broadcast_logs (date_utc, lead_id, phone, template_name, kind, status, wa_message_id, error_message, created_at)
       VALUES (?, ?, ?, ?, 'workflow_followup', ?, ?, ?, ?)`
    )
      .bind(
        dateUtc,
        lead.id,
        lead.phone,
        templateName,
        sendRes.sent ? "sent" : "failed",
        sendRes.messageId || null,
        sendRes.error || "",
        nowIso
      )
      .run();

    await this.env.DB.prepare(
      `UPDATE whatsapp_leads
       SET followup_count = followup_count + 1,
           last_outbound_at = ?,
           updated_at = ?
       WHERE id = ?`
    )
      .bind(nowIso, nowIso, lead.id)
      .run();
  }

  async run(event: WorkflowEvent<LeadFollowupParams>, step: WorkflowStep) {
    const { leadId, mode, startedAt, snoozeDays, snoozeReason, templateName } = event.payload;
    const activeTemplate = templateName || "salescowboy_followup_nudge";

    // MODE A: AI "SNOOZE" (e.g. prospect said "contact me in 30 days / next month")
    if (mode === "snooze" && snoozeDays && snoozeDays > 0) {
      const clampedDays = Math.min(Math.max(Math.round(snoozeDays), 1), 90);
      await step.sleep("ai-snooze-wait", `${clampedDays} days`);

      await step.do("send-snooze-wakeup", async () => {
        const lead = await this.checkEligible(leadId, startedAt);
        if (!lead) return { skipped: true };

        const params = [
          lead.name || "there",
          lead.service_interest || snoozeReason || "your project",
        ];
        const sendRes = await sendTemplateMessage(this.env, lead.phone, activeTemplate, params);
        const logText = `[Snooze Wake-Up Template: ${activeTemplate}] Hi ${params[0]}, following up as requested regarding ${params[1]}.`;
        await this.logOutboundAndIncrement(lead, logText, activeTemplate, sendRes);
        return { sent: sendRes.sent };
      });
      return;
    }

    // MODE B: 0–60 DAY DURABLE FOLLOW-UP SEQUENCE
    // Step 1: 4 Hours (inside Meta's 24-hour active window -> free-form Gemini contextual reply)
    await step.sleep("wait-4-hours", "4 hours");
    const step1 = await step.do("nudge-4h", async () => {
      const lead = await this.checkEligible(leadId, startedAt);
      if (!lead) return { continueSequence: false };

      const text = await generateShortGeminiNudge(this.env, lead, "4-hour gentle check-in");
      const sendRes = await sendFreeformText(this.env, lead.phone, text);
      await this.logOutboundAndIncrement(lead, text, "freeform_4h", sendRes);
      return { continueSequence: true };
    });
    if (!step1.continueSequence) return;

    // Step 2: 48 Hours (+44h -> outside 24h window -> Meta Approved Template with 1-tap Stop button)
    await step.sleep("wait-48-hours", "44 hours");
    const step2 = await step.do("nudge-48h-template", async () => {
      const lead = await this.checkEligible(leadId, startedAt);
      if (!lead) return { continueSequence: false };

      const params = [lead.name || "there", lead.service_interest || "your project"];
      const sendRes = await sendTemplateMessage(this.env, lead.phone, activeTemplate, params);
      await this.logOutboundAndIncrement(
        lead,
        `[48h Template: ${activeTemplate}] Hi ${params[0]}, checking in on ${params[1]}.`,
        activeTemplate,
        sendRes
      );
      return { continueSequence: true };
    });
    if (!step2.continueSequence) return;

    // Step 3: 14 Days (+12d -> Meta Approved Template)
    await step.sleep("wait-14-days", "12 days");
    const step3 = await step.do("nudge-14d-template", async () => {
      const lead = await this.checkEligible(leadId, startedAt);
      if (!lead) return { continueSequence: false };

      const params = [lead.name || "there", lead.service_interest || "your project"];
      const sendRes = await sendTemplateMessage(this.env, lead.phone, activeTemplate, params);
      await this.logOutboundAndIncrement(
        lead,
        `[14-Day Template: ${activeTemplate}] Hi ${params[0]}, still happy to help whenever you're ready for ${params[1]}.`,
        activeTemplate,
        sendRes
      );
      return { continueSequence: true };
    });
    if (!step3.continueSequence) return;

    // Step 4: 30 Days (+16d -> 1-month nudge)
    await step.sleep("wait-30-days", "16 days");
    const step4 = await step.do("nudge-30d-template", async () => {
      const lead = await this.checkEligible(leadId, startedAt);
      if (!lead) return { continueSequence: false };

      const params = [lead.name || "there", lead.service_interest || "your project"];
      const sendRes = await sendTemplateMessage(this.env, lead.phone, activeTemplate, params);
      await this.logOutboundAndIncrement(
        lead,
        `[30-Day Template: ${activeTemplate}] Hi ${params[0]}, checking in 1 month later on ${params[1]}.`,
        activeTemplate,
        sendRes
      );
      return { continueSequence: true };
    });
    if (!step4.continueSequence) return;

    // Step 5: 60 Days (+30d -> 2-month final check-in)
    await step.sleep("wait-60-days", "30 days");
    await step.do("nudge-60d-template", async () => {
      const lead = await this.checkEligible(leadId, startedAt);
      if (!lead) return { done: true };

      const params = [lead.name || "there", lead.service_interest || "your project"];
      const sendRes = await sendTemplateMessage(this.env, lead.phone, activeTemplate, params);
      await this.logOutboundAndIncrement(
        lead,
        `[60-Day Template: ${activeTemplate}] Hi ${params[0]}, final 2-month check-in from Sales Cowboy on ${params[1]}.`,
        activeTemplate,
        sendRes
      );
      return { done: true };
    });
  }
}

export default {
  async fetch(request: Request, env: WorkflowEnv): Promise<Response> {
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ ok: true, service: "salescowboy-whatsapp-workflow" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const secret = request.headers.get("X-Workflow-Secret") || "";
    const expected = env.WORKFLOW_SECRET || "salescowboy-workflow-secret-2026";
    if (secret !== expected) {
      return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const payload = (await request.json()) as LeadFollowupParams;
    const instance = await env.LEAD_FOLLOWUP_WORKFLOW.create({
      params: payload,
    });

    return new Response(
      JSON.stringify({ ok: true, instanceId: instance.id, status: await instance.status() }),
      { headers: { "Content-Type": "application/json" } }
    );
  },
};
