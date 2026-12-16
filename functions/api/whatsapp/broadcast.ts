// Opt-In-Only, Daily-Tier-Throttled WhatsApp Template Broadcast API for /dashboard
import {
  ensureWhatsappTables,
  sendWhatsAppTemplate,
  type WhatsAppEnv,
  type WhatsAppLead,
} from "../../lib/whatsapp-ai";

const CORS_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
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

async function getSetting(db: D1Database, key: string, fallback: string): Promise<string> {
  const row = await db
    .prepare("SELECT value FROM whatsapp_settings WHERE key = ?")
    .bind(key)
    .first<{ value: string }>();
  return row?.value ?? fallback;
}

export async function onRequest(context: EventContext<WhatsAppEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  try {
    await ensureWhatsappTables(env.DB);
    if (!(await verifyAdmin(request, env))) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: CORS_HEADERS,
      });
    }

    const todayUtc = new Date().toISOString().slice(0, 10);

    // GET: daily tier stats, eligible opted-in count, pacing alert, recent logs
    if (request.method === "GET") {
      const capStr = await getSetting(env.DB, "daily_tier_cap", "220");
      const defaultTemplate = await getSetting(
        env.DB,
        "default_followup_template",
        "salescowboy_followup_nudge"
      );
      const pacingAlert = await getSetting(env.DB, "template_pacing_alert", "");

      const sentTodayRow = await env.DB.prepare(
        "SELECT COUNT(DISTINCT phone) as cnt FROM whatsapp_broadcast_logs WHERE date_utc = ? AND status = 'sent'"
      )
        .bind(todayUtc)
        .first<{ cnt: number }>();

      const eligibleRow = await env.DB.prepare(
        "SELECT COUNT(*) as cnt FROM whatsapp_leads WHERE opted_in = 1 AND opted_out = 0"
      ).first<{ cnt: number }>();

      const optedOutRow = await env.DB.prepare(
        "SELECT COUNT(*) as cnt FROM whatsapp_leads WHERE opted_out = 1"
      ).first<{ cnt: number }>();

      const logsRes = await env.DB.prepare(
        "SELECT * FROM whatsapp_broadcast_logs ORDER BY id DESC LIMIT 30"
      ).all();

      return new Response(
        JSON.stringify({
          success: true,
          stats: {
            todayUtc,
            sentToday: sentTodayRow?.cnt || 0,
            dailyTierCap: Number(capStr) || 220,
            eligibleOptedIn: eligibleRow?.cnt || 0,
            optedOutCount: optedOutRow?.cnt || 0,
            defaultTemplate,
            pacingAlert,
          },
          logs: logsRes.results || [],
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // PATCH: update daily_tier_cap or clear template_pacing_alert
    if (request.method === "PATCH") {
      const body: any = await request.json();
      const nowIso = new Date().toISOString();

      if (body.daily_tier_cap !== undefined) {
        const cap = Math.min(Math.max(Number(body.daily_tier_cap) || 220, 10), 100000);
        await env.DB.prepare(
          `INSERT INTO whatsapp_settings (key, value, updated_at)
           VALUES ('daily_tier_cap', ?, ?)
           ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
        )
          .bind(String(cap), nowIso)
          .run();
      }

      if (body.clear_pacing_alert) {
        await env.DB.prepare(
          `INSERT INTO whatsapp_settings (key, value, updated_at)
           VALUES ('template_pacing_alert', '', ?)
           ON CONFLICT(key) DO UPDATE SET value = '', updated_at = excluded.updated_at`
        )
          .bind(nowIso)
          .run();
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: CORS_HEADERS,
      });
    }

    // POST: fire a tier-safe, opted-in-only Meta template broadcast
    if (request.method === "POST") {
      const body: any = await request.json();
      const templateName = String(body.template_name || "").trim();
      const languageCode = String(body.language_code || "en").trim();
      const stageFilter = String(body.stage || "all").trim();
      const customParam2 = String(body.param2 || "").trim();
      const dryRun = Boolean(body.dry_run);

      if (!templateName) {
        return new Response(
          JSON.stringify({ success: false, error: "Approved Meta template_name is required" }),
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const cap = Number(await getSetting(env.DB, "daily_tier_cap", "220")) || 220;
      const sentTodayRow = await env.DB.prepare(
        "SELECT COUNT(DISTINCT phone) as cnt FROM whatsapp_broadcast_logs WHERE date_utc = ? AND status = 'sent'"
      )
        .bind(todayUtc)
        .first<{ cnt: number }>();

      const sentToday = sentTodayRow?.cnt || 0;
      const remainingQuota = Math.max(cap - sentToday, 0);

      if (remainingQuota === 0 && !dryRun) {
        return new Response(
          JSON.stringify({
            success: false,
            error: `Daily messaging tier cap reached (${sentToday}/${cap}). Wait until tomorrow UTC or raise tier cap if Meta upgraded your portfolio.`,
          }),
          { status: 429, headers: CORS_HEADERS }
        );
      }

      // STRICT COMPLIANCE QUERY: ONLY opted_in = 1 AND opted_out = 0, excluding anyone already messaged today
      let query = `
        SELECT * FROM whatsapp_leads
        WHERE opted_in = 1
          AND opted_out = 0
          AND phone NOT IN (
            SELECT phone FROM whatsapp_broadcast_logs WHERE date_utc = ? AND status = 'sent'
          )
      `;
      const bindings: any[] = [todayUtc];

      if (stageFilter !== "all") {
        query += " AND stage = ?";
        bindings.push(stageFilter);
      }

      const maxBatch = Math.min(remainingQuota || cap, 50); // Safe per-request execution batch
      query += " ORDER BY updated_at DESC LIMIT ?";
      bindings.push(maxBatch);

      const leadsRes = await env.DB.prepare(query).bind(...bindings).all<WhatsAppLead>();
      const targets = leadsRes.results || [];

      if (dryRun) {
        return new Response(
          JSON.stringify({
            success: true,
            dryRun: true,
            eligibleCount: targets.length,
            remainingQuota,
            dailyTierCap: cap,
            samplePhones: targets.slice(0, 5).map((l) => ({
              name: l.name || l.phone,
              phone: l.phone,
              stage: l.stage,
            })),
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      let sentCount = 0;
      let failedCount = 0;
      let haltedByMetaPacing = false;

      for (const lead of targets) {
        const params = [
          lead.name || "there",
          customParam2 || lead.service_interest || "your business growth",
        ];

        const res = await sendWhatsAppTemplate(
          env,
          lead.phone,
          templateName,
          params,
          languageCode
        );
        const nowIso = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO whatsapp_broadcast_logs (date_utc, lead_id, phone, template_name, kind, status, wa_message_id, error_code, error_message, created_at)
           VALUES (?, ?, ?, ?, 'broadcast', ?, ?, ?, ?, ?)`
        )
          .bind(
            todayUtc,
            lead.id,
            lead.phone,
            templateName,
            res.sent ? "sent" : "failed",
            res.messageId || null,
            res.errorCode || "",
            res.error || "",
            nowIso
          )
          .run();

        if (res.sent) {
          sentCount++;
          await env.DB.prepare(
            `INSERT INTO whatsapp_messages (lead_id, wa_message_id, direction, sender, body, created_at)
             VALUES (?, ?, 'outbound', 'followup', ?, ?)`
          )
            .bind(
              lead.id,
              res.messageId || null,
              `[Broadcast Template: ${templateName}] Sent to ${params[0]} (${params[1]})`,
              nowIso
            )
            .run();
        } else {
          failedCount++;
          // Auto-halt immediately if Meta reports template paused/disabled/pacing
          if (["132015", "132016", "131049"].includes(res.errorCode || "")) {
            haltedByMetaPacing = true;
            await env.DB.prepare(
              `INSERT INTO whatsapp_settings (key, value, updated_at)
               VALUES ('template_pacing_alert', ?, ?)
               ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
            )
              .bind(
                `Broadcast halted: Meta code ${res.errorCode} (${res.error}) on ${templateName}`,
                nowIso
              )
              .run();
            break;
          }
        }
      }

      return new Response(
        JSON.stringify({
          success: true,
          sentCount,
          failedCount,
          haltedByMetaPacing,
          remainingQuotaAfter: Math.max(remainingQuota - sentCount, 0),
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    return new Response(JSON.stringify({ success: false, error: "Method not allowed" }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Broadcast error" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
