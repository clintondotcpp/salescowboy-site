"use client";

import { useState, useEffect, useCallback } from "react";
import { getAuthToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock,
  Megaphone,
  MessageCircle,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";

interface WhatsAppLead {
  id: number;
  phone: string;
  name: string;
  business_name: string;
  service_interest: string;
  budget_range: string;
  stage: string;
  ai_enabled: number;
  opted_in: number;
  opt_in_source: string;
  opted_out: number;
  snooze_until: string | null;
  followup_count: number;
  next_followup_at: string | null;
  created_at: string;
  updated_at: string;
}

interface WhatsAppMessage {
  id: number;
  lead_id: number;
  direction: "inbound" | "outbound";
  sender: "customer" | "ai" | "human" | "followup";
  body: string;
  created_at: string;
}

interface ConfigStatus {
  geminiConfigured: boolean;
  whatsappTokenConfigured: boolean;
  phoneNumberIdConfigured: boolean;
  webhookUrl: string;
  verifyTokenHint: string;
}

interface BroadcastStats {
  todayUtc: string;
  sentToday: number;
  dailyTierCap: number;
  eligibleOptedIn: number;
  optedOutCount: number;
  defaultTemplate: string;
  pacingAlert: string;
}

export default function AdminWhatsAppManager() {
  const { toast } = useToast();
  const [subTab, setSubTab] = useState<"inbox" | "broadcast">("inbox");
  const [leads, setLeads] = useState<WhatsAppLead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [messages, setMessages] = useState<WhatsAppMessage[]>([]);
  const [config, setConfig] = useState<ConfigStatus | null>(null);
  const [broadcastStats, setBroadcastStats] = useState<BroadcastStats | null>(null);
  const [broadcastLogs, setBroadcastLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [simMessage, setSimMessage] = useState(
    "Hi Sales Cowboy, I need a real estate app with Paystack for my Lagos company. How much?"
  );

  // Broadcast form state
  const [templateName, setTemplateName] = useState("salescowboy_promo_offer");
  const [broadcastStage, setBroadcastStage] = useState("all");
  const [param2, setParam2] = useState("2026 Growth & AI Systems");
  const [tierCapInput, setTierCapInput] = useState("220");
  const [broadcasting, setBroadcasting] = useState(false);

  const loadData = useCallback(
    async (targetLeadId?: number | null) => {
      const token = getAuthToken();
      if (!token) return;
      const activeId = targetLeadId !== undefined ? targetLeadId : selectedLeadId;
      try {
        const qs = activeId ? `?lead_id=${activeId}` : "";
        const [adminRes, bcastRes] = await Promise.all([
          fetch(`/api/whatsapp/admin${qs}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("/api/whatsapp/broadcast", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        const data = await adminRes.json();
        const bData = await bcastRes.json();

        if (data.success) {
          setLeads(data.leads || []);
          setConfig(data.config || null);
          if (activeId) {
            setMessages(data.messages || []);
          } else if (data.leads?.length > 0) {
            setSelectedLeadId(data.leads[0].id);
          }
        }
        if (bData.success) {
          setBroadcastStats(bData.stats || null);
          setBroadcastLogs(bData.logs || []);
          if (bData.stats?.dailyTierCap) {
            setTierCapInput(String(bData.stats.dailyTierCap));
          }
        }
      } catch {
        toast({
          title: "Error",
          description: "Could not load WhatsApp AI inbox",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [selectedLeadId, toast]
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || null;

  const toggleAi = async (lead: WhatsAppLead) => {
    const token = getAuthToken();
    if (!token) return;
    const nextVal = lead.ai_enabled ? 0 : 1;
    const res = await fetch("/api/whatsapp/admin", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: lead.id, ai_enabled: nextVal }),
    });
    const data = await res.json();
    if (data.success) {
      toast({
        title: nextVal ? "AI Resumed" : "Human Takeover Active",
        description: nextVal
          ? "Gemini AI + 0-60d Workflows active for this lead."
          : "AI paused so you can handle this chat personally.",
      });
      loadData(lead.id);
    }
  };

  const updateStage = async (leadId: number, stage: string) => {
    const token = getAuthToken();
    if (!token) return;
    const res = await fetch("/api/whatsapp/admin", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: leadId, stage }),
    });
    const data = await res.json();
    if (data.success) {
      toast({ title: "Stage Updated", description: `Lead moved to ${stage}` });
      loadData(leadId);
    }
  };

  const handleSendManualReply = async () => {
    if (!selectedLead || !replyText.trim()) return;
    const token = getAuthToken();
    if (!token) return;
    setSending(true);
    try {
      const res = await fetch("/api/whatsapp/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: "reply",
          lead_id: selectedLead.id,
          message: replyText.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReplyText("");
        toast({
          title: data.whatsappDelivered ? "Sent on WhatsApp" : "Saved to Thread",
          description: data.whatsappDelivered
            ? "Delivered via Meta WhatsApp Cloud API."
            : data.whatsappError || "Logged in inbox (add Meta token to deliver live).",
        });
        loadData(selectedLead.id);
      }
    } finally {
      setSending(false);
    }
  };

  const handleSimulateTest = async () => {
    if (!simMessage.trim()) return;
    const token = getAuthToken();
    if (!token) return;
    setSimulating(true);
    try {
      const res = await fetch("/api/whatsapp/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: "simulate",
          phone: "2348099990001",
          name: "Demo Prospect (Lagos)",
          message: simMessage.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast({
          title: "Gemini AI Replied!",
          description: "Check the conversation thread on the right.",
        });
        setSelectedLeadId(data.leadId);
        loadData(data.leadId);
      }
    } finally {
      setSimulating(false);
    }
  };

  const handleSaveTierCap = async () => {
    const token = getAuthToken();
    if (!token) return;
    const res = await fetch("/api/whatsapp/broadcast", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ daily_tier_cap: Number(tierCapInput) || 220 }),
    });
    const data = await res.json();
    if (data.success) {
      toast({ title: "Daily Tier Cap Updated", description: `Set to ${tierCapInput} recipients/24h.` });
      loadData(selectedLeadId);
    }
  };

  const handleClearPacingAlert = async () => {
    const token = getAuthToken();
    if (!token) return;
    await fetch("/api/whatsapp/broadcast", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ clear_pacing_alert: true }),
    });
    loadData(selectedLeadId);
  };

  const handleBroadcast = async (dryRun: boolean) => {
    const token = getAuthToken();
    if (!token) return;
    if (!dryRun && !confirm(`Send approved template "${templateName}" to eligible opted-in leads now?`)) {
      return;
    }
    setBroadcasting(true);
    try {
      const res = await fetch("/api/whatsapp/broadcast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          template_name: templateName,
          stage: broadcastStage,
          param2,
          dry_run: dryRun,
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (dryRun) {
          toast({
            title: "Dry-Run Preview Ready",
            description: `${data.eligibleCount} opted-in lead(s) eligible. Remaining daily quota: ${data.remainingQuota}/${data.dailyTierCap}.`,
          });
        } else {
          toast({
            title: data.haltedByMetaPacing ? "Halted by Meta Pacing!" : "Broadcast Complete",
            description: `Sent: ${data.sentCount} | Failed: ${data.failedCount}`,
            variant: data.haltedByMetaPacing ? "destructive" : "default",
          });
          loadData(selectedLeadId);
        }
      } else {
        toast({
          title: "Broadcast Blocked",
          description: data.error || "Check template name and daily tier quota.",
          variant: "destructive",
        });
      }
    } finally {
      setBroadcasting(false);
    }
  };

  const handleDeleteLead = async (id: number) => {
    if (!confirm("Delete this WhatsApp lead and conversation?")) return;
    const token = getAuthToken();
    if (!token) return;
    await fetch(`/api/whatsapp/admin?id=${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setSelectedLeadId(null);
    setMessages([]);
    loadData(null);
  };

  return (
    <div className="space-y-6">
      {/* Meta Template Pacing Alert Banner */}
      {broadcastStats?.pacingAlert && (
        <div className="rounded-2xl border-2 border-red-600 bg-red-50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-bold text-red-800">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{broadcastStats.pacingAlert}</span>
          </div>
          <Button size="sm" variant="outline" onClick={handleClearPacingAlert}>
            Dismiss Alert
          </Button>
        </div>
      )}

      {/* Header & Sub-Tab Switcher */}
      <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#B45309]" />
              WhatsApp AI Concierge + 0-60d Workflows
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Webhook:{" "}
              <code className="bg-[#F4F3EB] border border-[#111111]/20 px-2 py-0.5 rounded font-mono text-[#111111]">
                {config?.webhookUrl || "https://salescowboy.com.ng/api/whatsapp/webhook"}
              </code>{" "}
              | 1-Tap Opt-Out &amp; AI Snooze Active
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant={subTab === "inbox" ? "default" : "outline"}
              onClick={() => setSubTab("inbox")}
              className="font-bold border-2 border-[#111111]"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              Live Inbox ({leads.length})
            </Button>
            <Button
              size="sm"
              variant={subTab === "broadcast" ? "default" : "outline"}
              onClick={() => setSubTab("broadcast")}
              className="font-bold border-2 border-[#111111]"
            >
              <Megaphone className="w-3.5 h-3.5 mr-1.5" />
              Broadcasts &amp; Tier Cap
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadData(selectedLeadId)}
              className="border-2 border-[#111111] font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {config && (
          <div className="flex flex-wrap gap-3 pt-2 border-t border-border text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              {config.geminiConfigured ? (
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600" />
              )}
              GEMINI_API_KEY
            </span>
            <span className="inline-flex items-center gap-1.5">
              {config.whatsappTokenConfigured ? (
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600" />
              )}
              WHATSAPP_ACCESS_TOKEN
            </span>
            <span className="inline-flex items-center gap-1.5">
              {config.phoneNumberIdConfigured ? (
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600" />
              )}
              WHATSAPP_PHONE_NUMBER_ID
            </span>
            {broadcastStats && (
              <span className="ml-auto inline-flex items-center gap-1.5 text-[#111111]">
                <ShieldCheck className="w-4 h-4 text-green-700" />
                Daily Tier: {broadcastStats.sentToday} / {broadcastStats.dailyTierCap} | Opted-In:{" "}
                {broadcastStats.eligibleOptedIn} | Opted-Out: {broadcastStats.optedOutCount}
              </span>
            )}
          </div>
        )}
      </div>

      {subTab === "broadcast" ? (
        /* BROADCASTS & DAILY TIER CAP VIEW */
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border-2 border-[#111111] bg-white p-6 shadow-[4px_4px_0px_#111111] space-y-5">
            <div>
              <h3 className="text-lg font-black uppercase">
                Opt-In-Only Promo Template Broadcast
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Strictly messages leads who opted in (`opted_in = 1 AND opted_out = 0`). Always include a &quot;Stop / Not Interested&quot; quick-reply button on your Meta template to keep Quality Rating Green.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase block mb-1.5">
                  Approved Meta Template Name
                </label>
                <input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm font-mono"
                  placeholder="salescowboy_promo_offer"
                />
              </div>
              <div>
                <label className="text-xs font-black uppercase block mb-1.5">
                  Audience Stage Filter
                </label>
                <select
                  value={broadcastStage}
                  onChange={(e) => setBroadcastStage(e.target.value)}
                  className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm font-bold"
                >
                  <option value="all">All Opted-In Leads</option>
                  <option value="new">New Leads</option>
                  <option value="qualifying">Qualifying Leads</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="ready_to_pay">Ready to Pay</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-black uppercase block mb-1.5">
                Template Variable &#123;&#123;2&#125;&#125; (Offer / Topic)
              </label>
              <input
                type="text"
                value={param2}
                onChange={(e) => setParam2(e.target.value)}
                className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
                placeholder="2026 Website & AI Automation Offer"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => handleBroadcast(true)}
                disabled={broadcasting}
                className="border-2 border-[#111111] font-bold"
              >
                Preview Eligible Count (Dry Run)
              </Button>
              <Button
                onClick={() => handleBroadcast(false)}
                disabled={broadcasting}
                className="bg-[#111111] text-[#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] font-black uppercase"
              >
                <Megaphone className="w-4 h-4 mr-2" />
                {broadcasting ? "Sending..." : "Send Tier-Safe Broadcast"}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {/* Tier Cap Setting */}
            <div className="rounded-2xl border-2 border-[#111111] bg-[#F5D01E]/25 p-5 space-y-3">
              <h4 className="text-sm font-black uppercase">Daily Meta Messaging Tier Cap</h4>
              <p className="text-xs text-[#4A4943]">
                New Meta portfolios start at 250/24h (we default to 220 safely). Raise to 2000 / 10000 / 100000 as Meta upgrades your tier.
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={tierCapInput}
                  onChange={(e) => setTierCapInput(e.target.value)}
                  className="w-32 rounded-xl border-2 border-[#111111] bg-white px-3 py-1.5 text-sm font-black"
                />
                <Button size="sm" onClick={handleSaveTierCap} className="bg-[#111111] text-[#F5D01E] font-bold">
                  Save Cap
                </Button>
              </div>
            </div>

            {/* Recent Broadcast Logs */}
            <div className="rounded-2xl border-2 border-[#111111] bg-white p-5">
              <h4 className="text-sm font-black uppercase mb-3">Recent Template Sends</h4>
              {broadcastLogs.length === 0 ? (
                <p className="text-xs text-muted-foreground">No template sends logged yet.</p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                  {broadcastLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between border-b border-border pb-1.5"
                    >
                      <div>
                        <span className="font-bold">{log.phone}</span>{" "}
                        <span className="text-muted-foreground">({log.template_name})</span>
                      </div>
                      <span
                        className={`font-black uppercase ${
                          log.status === "sent" ? "text-green-700" : "text-red-600"
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* LIVE INBOX VIEW */
        <>
          <div className="rounded-2xl border-2 border-[#111111] bg-[#F5D01E]/25 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider shrink-0">
              <Sparkles className="w-4 h-4 text-[#B45309]" />
              Test Gemini AI:
            </div>
            <input
              type="text"
              value={simMessage}
              onChange={(e) => setSimMessage(e.target.value)}
              placeholder="Type a sample customer WhatsApp message..."
              className="flex-1 rounded-xl border-2 border-[#111111] bg-white px-3.5 py-2 text-sm font-medium"
            />
            <Button
              onClick={handleSimulateTest}
              disabled={simulating}
              className="bg-[#111111] text-[#F5D01E] hover:bg-[#111111]/90 font-bold shrink-0"
            >
              {simulating ? "Thinking..." : "Simulate Customer Chat"}
            </Button>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]">
              <div className="bg-[#111111] text-[#F4F3EB] px-4 py-3 text-xs font-black uppercase tracking-wider flex justify-between">
                <span>WhatsApp Leads ({leads.length})</span>
                <span className="text-[#F5D01E]">0-60d Workflow</span>
              </div>
              {loading ? (
                <div className="p-8 text-center text-sm text-muted-foreground">Loading...</div>
              ) : leads.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  No chats yet. Use &quot;Simulate Customer Chat&quot; above!
                </div>
              ) : (
                <div className="divide-y divide-border max-h-[540px] overflow-y-auto">
                  {leads.map((lead) => (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => {
                        setSelectedLeadId(lead.id);
                        loadData(lead.id);
                      }}
                      className={`w-full text-left p-4 transition-colors cursor-pointer ${
                        selectedLeadId === lead.id ? "bg-[#F5D01E]/25" : "hover:bg-[#F4F3EB]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-sm text-[#111111] truncate">
                          {lead.name || lead.phone}
                        </span>
                        {lead.opted_out ? (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-400">
                            OPTED OUT
                          </span>
                        ) : (
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-[#111111] ${
                              lead.ai_enabled
                                ? "bg-[#F5D01E] text-[#111111]"
                                : "bg-gray-200 text-gray-700"
                            }`}
                          >
                            {lead.ai_enabled ? "AI ON" : "PAUSED"}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{lead.phone}</div>
                      <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-bold">
                        <span className="uppercase px-2 py-0.5 rounded bg-[#111111] text-white">
                          {lead.stage}
                        </span>
                        {lead.snooze_until && (
                          <span className="inline-flex items-center gap-1 text-blue-700">
                            <Clock className="w-3 h-3" /> Snoozed
                          </span>
                        )}
                        <span className="text-muted-foreground ml-auto">
                          Nudges: {lead.followup_count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-8 rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]">
              {!selectedLead ? (
                <div className="p-16 text-center text-muted-foreground">
                  <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  Select a lead on the left to view the live WhatsApp conversation.
                </div>
              ) : (
                <div className="flex flex-col h-[600px]">
                  <div className="p-4 border-b-2 border-[#111111] bg-[#F4F3EB] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-black text-base text-[#111111]">
                        {selectedLead.name || selectedLead.phone}{" "}
                        {selectedLead.business_name && (
                          <span className="text-xs font-bold text-[#B45309]">
                            ({selectedLead.business_name})
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {selectedLead.phone}
                        {selectedLead.service_interest ? ` • ${selectedLead.service_interest}` : ""}
                        {selectedLead.snooze_until
                          ? ` • Snoozed until ${new Date(selectedLead.snooze_until).toLocaleDateString()}`
                          : ""}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={selectedLead.stage}
                        onChange={(e) => updateStage(selectedLead.id, e.target.value)}
                        className="rounded-lg border-2 border-[#111111] bg-white px-2.5 py-1.5 text-xs font-bold uppercase"
                      >
                        <option value="new">New</option>
                        <option value="qualifying">Qualifying</option>
                        <option value="proposal_sent">Proposal Sent</option>
                        <option value="ready_to_pay">Ready to Pay</option>
                        <option value="won">Won</option>
                        <option value="archived">Archived</option>
                      </select>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleAi(selectedLead)}
                        className="border-2 border-[#111111] font-bold text-xs"
                      >
                        {selectedLead.ai_enabled ? (
                          <>
                            <PauseCircle className="w-3.5 h-3.5 mr-1" />
                            Pause AI
                          </>
                        ) : (
                          <>
                            <PlayCircle className="w-3.5 h-3.5 mr-1" />
                            Resume AI
                          </>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteLead(selectedLead.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#FAF9F4]">
                    {messages.map((m) => {
                      const isCustomer = m.direction === "inbound";
                      return (
                        <div
                          key={m.id}
                          className={`flex ${isCustomer ? "justify-start" : "justify-end"}`}
                        >
                          <div
                            className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed border-2 border-[#111111] ${
                              isCustomer
                                ? "bg-white text-[#111111]"
                                : m.sender === "human"
                                ? "bg-[#111111] text-white"
                                : "bg-[#F5D01E] text-[#111111] font-medium"
                            }`}
                          >
                            <div className="text-[10px] font-black uppercase tracking-wider opacity-70 mb-1">
                              {m.sender === "customer"
                                ? "Customer"
                                : m.sender === "followup"
                                ? "Workflow / Template Nudge"
                                : m.sender === "human"
                                ? "You (Manual)"
                                : "Gemini AI Advisor"}
                            </div>
                            <div className="whitespace-pre-wrap">{m.body}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 border-t-2 border-[#111111] bg-white flex gap-2">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendManualReply();
                      }}
                      placeholder="Write a personal reply to send on WhatsApp..."
                      className="flex-1 rounded-xl border-2 border-[#111111] px-3.5 py-2 text-sm"
                    />
                    <Button
                      onClick={handleSendManualReply}
                      disabled={sending || !replyText.trim()}
                      className="bg-[#111111] text-[#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] font-bold"
                    >
                      <Send className="w-4 h-4 mr-1.5" />
                      Send
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
