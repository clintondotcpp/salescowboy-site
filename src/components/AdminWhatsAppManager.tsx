"use client";

import { useState, useEffect, useCallback } from "react";
import { getAuthToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Bot,
  CheckCircle2,
  Clock,
  MessageCircle,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  AlertCircle,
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
  followup_count: number;
  last_inbound_at: string | null;
  last_outbound_at: string | null;
  next_followup_at: string | null;
  notes: string;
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

export default function AdminWhatsAppManager() {
  const { toast } = useToast();
  const [leads, setLeads] = useState<WhatsAppLead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [messages, setMessages] = useState<WhatsAppMessage[]>([]);
  const [config, setConfig] = useState<ConfigStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [runningFollowups, setRunningFollowups] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [simMessage, setSimMessage] = useState(
    "Hi Sales Cowboy, I need a real estate mobile app with Paystack for my Lagos company. How much?"
  );

  const loadData = useCallback(
    async (targetLeadId?: number | null) => {
      const token = getAuthToken();
      if (!token) return;
      const activeId = targetLeadId !== undefined ? targetLeadId : selectedLeadId;
      try {
        const qs = activeId ? `?lead_id=${activeId}` : "";
        const res = await fetch(`/api/whatsapp/admin${qs}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) {
          setLeads(data.leads || []);
          setConfig(data.config || null);
          if (activeId) {
            setMessages(data.messages || []);
          } else if (data.leads?.length > 0) {
            setSelectedLeadId(data.leads[0].id);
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
          ? "Gemini AI will reply and follow up with this lead automatically."
          : "AI paused for this lead so you can chat personally.",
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
            ? "Message delivered via Meta WhatsApp Cloud API."
            : data.whatsappError || "Logged in inbox (configure Meta token to deliver live).",
        });
        loadData(selectedLead.id);
      }
    } finally {
      setSending(false);
    }
  };

  const handleRunFollowups = async () => {
    const token = getAuthToken();
    if (!token) return;
    setRunningFollowups(true);
    try {
      const res = await fetch("/api/whatsapp/followups", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast({
          title: "Follow-Up Check Complete",
          description: `Processed ${data.processed} due lead(s).`,
        });
        loadData(selectedLeadId);
      }
    } finally {
      setRunningFollowups(false);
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
      } else {
        toast({
          title: "Simulation Failed",
          description: data.error || "Check GEMINI_API_KEY in Cloudflare Pages settings.",
          variant: "destructive",
        });
      }
    } finally {
      setSimulating(false);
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
      {/* Setup Status & Webhook Info Bar */}
      <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#B45309]" />
              Sales Cowboy WhatsApp AI Concierge (Gemini 2.5 Flash)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Webhook URL:{" "}
              <code className="bg-[#F4F3EB] border border-[#111111]/20 px-2 py-0.5 rounded font-mono text-xs text-[#111111]">
                {config?.webhookUrl || "https://salescowboy.com.ng/api/whatsapp/webhook"}
              </code>{" "}
              | Verify Token:{" "}
              <code className="bg-[#F4F3EB] border border-[#111111]/20 px-2 py-0.5 rounded font-mono text-xs text-[#111111]">
                {config?.verifyTokenHint || "salescowboy-wa-verify-2026"}
              </code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadData(selectedLeadId)}
              className="border-2 border-[#111111] font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Refresh
            </Button>
            <Button
              size="sm"
              onClick={handleRunFollowups}
              disabled={runningFollowups}
              className="bg-[#111111] text-[#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] font-bold"
            >
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              {runningFollowups ? "Running..." : "Run Due Follow-Ups"}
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
              GEMINI_API_KEY: {config.geminiConfigured ? "Connected" : "Add in Cloudflare Pages Env"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {config.whatsappTokenConfigured ? (
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600" />
              )}
              WHATSAPP_ACCESS_TOKEN: {config.whatsappTokenConfigured ? "Connected" : "Add in Cloudflare Pages Env"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {config.phoneNumberIdConfigured ? (
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600" />
              )}
              WHATSAPP_PHONE_NUMBER_ID: {config.phoneNumberIdConfigured ? "Connected" : "Add in Cloudflare Pages Env"}
            </span>
          </div>
        )}
      </div>

      {/* Live Gemini Test Simulator */}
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

      {/* Main Inbox Split Pane */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Leads List */}
        <div className="lg:col-span-4 rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]">
          <div className="bg-[#111111] text-[#F4F3EB] px-4 py-3 text-xs font-black uppercase tracking-wider flex justify-between">
            <span>WhatsApp Leads ({leads.length})</span>
            <span className="text-[#F5D01E]">Auto Follow-Up</span>
          </div>
          {loading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">Loading leads...</div>
          ) : leads.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No WhatsApp conversations yet. Use &quot;Simulate Customer Chat&quot; above to test Gemini right now!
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
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-[#111111] ${
                        lead.ai_enabled
                          ? "bg-[#F5D01E] text-[#111111]"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {lead.ai_enabled ? "AI ON" : "PAUSED"}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{lead.phone}</div>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-bold">
                    <span className="uppercase px-2 py-0.5 rounded bg-[#111111] text-white">
                      {lead.stage}
                    </span>
                    {lead.service_interest && (
                      <span className="text-[#B45309] truncate max-w-[140px]">
                        {lead.service_interest}
                      </span>
                    )}
                    <span className="text-muted-foreground ml-auto">
                      FU: {lead.followup_count}/3
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Active Conversation Thread */}
        <div className="lg:col-span-8 rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]">
          {!selectedLead ? (
            <div className="p-16 text-center text-muted-foreground">
              <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-40" />
              Select a lead on the left to view the live WhatsApp conversation.
            </div>
          ) : (
            <div className="flex flex-col h-[600px]">
              {/* Lead Header Controls */}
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
                    {selectedLead.budget_range ? ` • Budget: ${selectedLead.budget_range}` : ""}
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
                        Pause AI (Take Over)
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

              {/* Messages Feed */}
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
                            ? "Gemini Auto Follow-Up"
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

              {/* Manual Reply Bar */}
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
    </div>
  );
}

