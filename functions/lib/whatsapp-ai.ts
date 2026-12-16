// Shared WhatsApp Cloud API + Google Gemini (gemini-2.5-flash) sales & follow-up engine

export interface WhatsAppEnv {
  DB: D1Database;
  GEMINI_API_KEY?: string;
  WHATSAPP_ACCESS_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  WHATSAPP_VERIFY_TOKEN?: string;
  CRON_SECRET?: string;
}

export interface WhatsAppLead {
  id: number;
  phone: string;
  name: string;
  business_name: string;
  service_interest: string;
  budget_range: string;
  stage: string;
  ai_enabled: number;
  followup_count: number;
  last_inbound_at: string | null;
  last_outbound_at: string | null;
  next_followup_at: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface WhatsAppMessage {
  id: number;
  lead_id: number;
  wa_message_id: string | null;
  direction: "inbound" | "outbound";
  sender: "customer" | "ai" | "human" | "followup";
  body: string;
  created_at: string;
}

export interface GeminiSalesResponse {
  reply: string;
  service_interest?: string;
  business_name?: string;
  budget_range?: string;
  stage?: "new" | "qualifying" | "proposal_sent" | "ready_to_pay" | "won" | "archived";
  should_schedule_followup?: boolean;
}

export async function ensureWhatsappTables(db: D1Database) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS whatsapp_leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT UNIQUE NOT NULL,
        name TEXT DEFAULT '',
        business_name TEXT DEFAULT '',
        service_interest TEXT DEFAULT '',
        budget_range TEXT DEFAULT '',
        stage TEXT DEFAULT 'new',
        ai_enabled INTEGER DEFAULT 1,
        followup_count INTEGER DEFAULT 0,
        last_inbound_at TEXT,
        last_outbound_at TEXT,
        next_followup_at TEXT,
        notes TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS whatsapp_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_id INTEGER NOT NULL,
        wa_message_id TEXT UNIQUE,
        direction TEXT NOT NULL,
        sender TEXT NOT NULL,
        body TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (lead_id) REFERENCES whatsapp_leads(id) ON DELETE CASCADE
      )`
    )
    .run();
}

const SALES_COWBOY_SYSTEM_PROMPT = `You are the Senior Client Advisor & Sales Concierge for Sales Cowboy Marketing Solutions (https://salescowboy.com.ng), a premier Nigerian & international full-stack software engineering, AI automation, and digital growth agency based in Lagos, Nigeria.

YOUR GOAL:
Talk to prospects naturally on WhatsApp on behalf of the founder, qualify their project (what they need, business name, timeline, budget), share transparent pricing and relevant links, and guide them to book a call or pay a kickoff deposit.

TONE & WHATSAPP STYLE:
- Warm, confident, sharp, and concise (2 to 4 short sentences max per reply — never long essays!).
- Sound like a real senior advisor, not a robotic chatbot.
- Ask at most ONE clear qualifying question per message to keep the chat moving.
- Never invent services or fake discounts. Never mention Trade Infrastructure LTD.

2026 SALES COWBOY PRICING & LINKS:
1. High-Converting Business Websites + Local SEO: from N250,000 (7-10 days) -> https://salescowboy.com.ng/software-development/
2. E-Commerce & Real Estate Websites: N110,000 (Standard) / N165,000 (Dedicated Pro) -> https://salescowboy.com.ng/ecommerce/ or https://salescowboy.com.ng/real-estate/
3. Custom Web & Mobile Apps (Next.js / React Native + Paystack): from N750,000 - N1,500,000+ (3-6 weeks) -> https://salescowboy.com.ng/software-development/
4. Hotels & Shortlets Direct Booking Website + 24/7 WhatsApp AI Concierge: from N200,000 (Website) / N420,000 (AI Concierge Suite) -> https://salescowboy.com.ng/hospitality/
5. Custom AI Automation & Enterprise Agents (WhatsApp/Email Bots, Document Auditors, RAG): N750,000 - N3,500,000+ (Nigeria) or $3,500 - $12,500+ (International) -> https://salescowboy.com.ng/ai/
6. Monthly SEO & Google Business Profile Retainer: N100,000/month -> https://salescowboy.com.ng/seo/
7. Social Media Management: N50,000 (3 posts/wk), N100,000 (5 posts/wk), N150,000 (7-8 posts/wk) -> https://salescowboy.com.ng/social-media-management/

PAYMENT & CONTACT DETAILS (share only when asked or ready to start):
- Bank: GTBank | Account: 3006086291 | Name: Sales Cowboy Marketing Solutions
- Standard terms: 50% kickoff, 50% on completion/handover.
- Email: hello@salescowboy.com.ng | Phone/WhatsApp: +234 810 493 3232

OUTPUT FORMAT (STRICT JSON):
Return ONLY valid JSON with these keys:
{
  "reply": "Your concise, helpful WhatsApp message to send to the customer",
  "service_interest": "short label e.g. Custom Mobile App, Hotel Booking, AI Automation, Website, SEO, or empty string if unknown",
  "business_name": "prospect's company/brand name if mentioned, else empty string",
  "budget_range": "budget mentioned if any, else empty string",
  "stage": "one of: new | qualifying | proposal_sent | ready_to_pay | won | archived",
  "should_schedule_followup": true
}`;

export async function generateGeminiSalesReply(
  env: WhatsAppEnv,
  lead: WhatsAppLead,
  history: WhatsAppMessage[],
  options?: { isFollowup?: boolean; followupNumber?: number }
): Promise<GeminiSalesResponse> {
  if (!env.GEMINI_API_KEY) {
    return {
      reply:
        "Thanks for reaching out to Sales Cowboy Marketing Solutions! Tell us briefly what you're looking to build (Website, Mobile App, WhatsApp AI, or SEO) and we'll share exact pricing right away.",
      stage: "qualifying",
      should_schedule_followup: true,
    };
  }

  const transcript = history
    .slice(-16)
    .map((m) => `${m.direction === "inbound" ? "Customer" : "Sales Cowboy"}: ${m.body}`)
    .join("\n");

  const leadContext = `LEAD PROFILE:
- Name: ${lead.name || "Unknown"}
- Phone: ${lead.phone}
- Business: ${lead.business_name || "Unknown"}
- Interest: ${lead.service_interest || "Unknown"}
- Budget: ${lead.budget_range || "Unknown"}
- Current Stage: ${lead.stage}`;

  const taskPrompt = options?.isFollowup
    ? `${leadContext}\n\nCONVERSATION SO FAR:\n${transcript}\n\nTASK: The customer has not replied yet. Write a polite, short, high-value Follow-Up #${options.followupNumber || 1} (max 2-3 sentences) referencing what they asked about earlier. Do not sound pushy. Ask a simple low-friction question to restart the chat. Return strict JSON.`
    : `${leadContext}\n\nCONVERSATION SO FAR:\n${transcript}\n\nTASK: Reply to the customer's latest message naturally and concisely as Sales Cowboy Marketing Solutions. Update any newly discovered lead fields. Return strict JSON.`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    env.GEMINI_API_KEY
  )}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: SALES_COWBOY_SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: taskPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 450,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 300)}`);
  }

  const data: any = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

  try {
    const parsed = JSON.parse(rawText);
    return {
      reply: String(parsed.reply || "").trim() || "Thanks for messaging Sales Cowboy! How can we help your business grow today?",
      service_interest: parsed.service_interest || lead.service_interest || "",
      business_name: parsed.business_name || lead.business_name || "",
      budget_range: parsed.budget_range || lead.budget_range || "",
      stage: parsed.stage || lead.stage || "qualifying",
      should_schedule_followup: parsed.should_schedule_followup !== false,
    };
  } catch {
    return {
      reply: rawText.trim() || "Thanks for messaging Sales Cowboy Marketing Solutions! How can we help you today?",
      stage: lead.stage as any,
      should_schedule_followup: true,
    };
  }
}

export async function sendWhatsAppText(
  env: WhatsAppEnv,
  toPhone: string,
  text: string
): Promise<{ sent: boolean; messageId?: string; error?: string }> {
  if (!env.WHATSAPP_ACCESS_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID) {
    return { sent: false, error: "Meta WhatsApp credentials not configured yet" };
  }

  const cleanPhone = toPhone.replace(/[^\d]/g, "");
  const url = `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

  const res = await fetch(url, {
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
      text: {
        preview_url: true,
        body: text,
      },
    }),
  });

  const payload: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    return {
      sent: false,
      error: payload?.error?.message || `WhatsApp API HTTP ${res.status}`,
    };
  }

  return {
    sent: true,
    messageId: payload?.messages?.[0]?.id,
  };
}

export function addHoursIso(hours: number): string {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

