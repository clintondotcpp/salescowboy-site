"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ArrowRight,
  Bot,
  Check,
  Cpu,
  Database,
  FileSearch,
  Globe,
  Lock,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";

const WHATSAPP_NUMBER = "2348104933232";
const waUrl = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

type DemoTab = "concierge" | "auditor" | "brain";
type CurrencyMode = "NGN" | "USD";

interface DemoScenario {
  id: string;
  label: string;
  inputTitle: string;
  inputBody: string;
  steps: string[];
  outputTitle: string;
  outputBody: string;
  metrics: { label: string; value: string }[];
}

const DEMO_SCENARIOS: Record<DemoTab, DemoScenario[]> = {
  concierge: [
    {
      id: "hotel",
      label: "Hotel / Shortlet Booking",
      inputTitle: "Incoming WhatsApp Message (11:18 PM)",
      inputBody:
        '"Hi, is your 2-bedroom Lekki apartment free this Friday to Sunday? How much total with caution fee?"',
      steps: [
        "Intent classified: availability_and_quote (confidence 0.99)",
        "Queried live PostgreSQL calendar: Lekki_2BR_Unit4 -> OPEN (Fri-Sun)",
        "Calculated total: 2 nights x N140,000 + N50,000 refundable caution = N330,000",
        "Generated Paystack checkout link + logged lead in CRM",
      ],
      outputTitle: "AI Agent WhatsApp Reply (Sent in 2.4s)",
      outputBody:
        "Good evening! Yes, our 2-Bedroom Lekki Suite (Unit 4) is available Friday to Sunday.\n\n- 2 Nights: N280,000\n- Refundable Caution Fee: N50,000\n- Total: N330,000\n\nLock in your dates immediately via Paystack: https://paystack.shop/sc-unit4-fri. Once confirmed, I will send your check-in PIN and directions automatically.",
      metrics: [
        { label: "Latency", value: "2.4 sec" },
        { label: "DB Check", value: "Live SQL" },
        { label: "Checkout", value: "Paystack API" },
      ],
    },
    {
      id: "order",
      label: "E-Commerce Order & Invoice",
      inputTitle: "Incoming WhatsApp / Email Order",
      inputBody:
        '"Need 4 cartons of 5L Solar Inverter Battery Water delivered to Wuse II, Abuja. Send company invoice."',
      steps: [
        "Parsed SKU: INV-WATER-5L x 4 cartons -> Abuja Warehouse stock: 42 units",
        "Applied bulk tier pricing + Wuse II dispatch rider fee (N6,500)",
        "Generated PDF Tax Invoice #SC-2026-884 + Paystack transfer account",
        "Dispatched confirmation to customer + notified warehouse Slack/WhatsApp",
      ],
      outputTitle: "AI Agent Reply + Auto-Invoice (Sent in 2.9s)",
      outputBody:
        "Order #SC-2026-884 is ready for dispatch to Wuse II, Abuja.\n\n- 4x Cartons 5L Battery Water: N96,000\n- Same-Day Dispatch (Wuse II): N6,500\n- Total Due: N102,500\n\nYour branded PDF invoice is attached. Pay via transfer or card here to trigger immediate rider dispatch.",
      metrics: [
        { label: "Latency", value: "2.9 sec" },
        { label: "Stock Sync", value: "Real-Time" },
        { label: "Invoice", value: "Auto PDF" },
      ],
    },
    {
      id: "realestate",
      label: "Real Estate Lead Qualification",
      inputTitle: "Incoming Meta Ad -> WhatsApp Lead",
      inputBody:
        '"Saw your ad for the 4-bedroom terrace in Guzape. What is the payment plan and can I inspect tomorrow?"',
      steps: [
        "Retrieved property sheet: Guzape_Terrace_4BR (N185M outright / 30% initial deposit)",
        "Checked agent inspection slots for tomorrow: 11:00 AM & 3:00 PM open",
        "Tagged lead as HIGH_INTENT_BUYER in CRM with budget & timeline fields",
        "Sent brochure + interactive slot confirmation",
      ],
      outputTitle: "AI Agent Reply (Sent in 2.1s)",
      outputBody:
        "Thanks for reaching out about our 4-Bedroom Terrace in Guzape (N185M).\n\n- Payment Plan: 30% initial deposit, balance spread across 12 months\n- Title: C of O verified\n\nI have 11:00 AM and 3:00 PM open tomorrow for a private site inspection. Reply 1 or 2 and I will book your senior advisor immediately.",
      metrics: [
        { label: "Latency", value: "2.1 sec" },
        { label: "CRM Tag", value: "High Intent" },
        { label: "Booking", value: "Calendar Sync" },
      ],
    },
  ],
  auditor: [
    {
      id: "waybill",
      label: "Logistics Waybill Batch",
      inputTitle: "Uploaded Document: Lagos-Abuja_Waybill_Batch_14.pdf (18 pages)",
      inputBody:
        "Scanned dispatch manifests, driver fuel receipts, and signed POD slips from 6 interstate trucks.",
      steps: [
        "OCR + Vision extraction completed across 18 pages (99.4% field confidence)",
        "Cross-checked waybill weights against dispatch manifest & rate card",
        "FLAGGED ANOMALY: Truck #LG-409 fuel receipt duplicated (N48,500 billed twice)",
        "Exported clean JSON + reconciled CSV directly to Finance ERP",
      ],
      outputTitle: "Structured Audit Output",
      outputBody:
        '{\n  "batch_id": "WB-2026-014",\n  "waybills_verified": 17,\n  "total_reconciled_ngn": 2480500,\n  "anomalies_flagged": [\n    {\n      "truck": "LG-409",\n      "issue": "Duplicate diesel receipt #8821",\n      "amount_saved_ngn": 48500\n    }\n  ],\n  "erp_sync": "READY_FOR_APPROVAL"\n}',
      metrics: [
        { label: "Pages Parsed", value: "18 Pages" },
        { label: "Audit Speed", value: "4.2 sec" },
        { label: "Leak Caught", value: "N48,500" },
      ],
    },
    {
      id: "boq",
      label: "Construction BoQ Audit",
      inputTitle: "Uploaded Document: Victoria_Island_Fitout_BoQ_v3.xlsx",
      inputBody:
        "Contractor Bill of Quantities with 142 line items across electrical, plumbing, and finishing.",
      steps: [
        "Normalized 142 line items against company benchmark unit-rate database",
        "Detected 3 unit-rate variances > 18% above Q4 Lagos market benchmark",
        "Detected formula sum mismatch in Section 4 (Electrical Fixtures)",
        "Generated executive variance report for Procurement Director",
      ],
      outputTitle: "BoQ Variance Summary",
      outputBody:
        '{\n  "line_items_audited": 142,\n  "formula_errors": 1,\n  "overpriced_items": 3,\n  "potential_savings_ngn": 1840000,\n  "top_flag": "2.5mm Copper Cable quoted +24% above verified vendor rate"\n}',
      metrics: [
        { label: "Line Items", value: "142 Rows" },
        { label: "Variances", value: "3 Flagged" },
        { label: "Savings", value: "N1.84M" },
      ],
    },
  ],
  brain: [
    {
      id: "sla",
      label: "Client Retainer & Refund Policy",
      inputTitle: "Internal Staff Query (Role: Account Manager)",
      inputBody:
        '"A client wants to pause their monthly SEO retainer mid-cycle and carry unused deliverables to next quarter. What is our policy?"',
      steps: [
        "Verified user RBAC role: Account_Manager (access granted to Operations_SOPs)",
        "pgvector cosine search across 340 indexed company PDFs & Notion docs",
        "Retrieved top 2 verified chunks: Retainer_Agreement_v4.pdf (p. 6), Ops_Handbook.md",
        "Synthesized grounded answer with exact policy citations (zero hallucination)",
      ],
      outputTitle: "Company Brain Answer (Grounded in Internal Docs)",
      outputBody:
        "Per Retainer_Agreement_v4.pdf (Section 4.2): Clients may pause a monthly retainer with 14 days written notice before the next billing cycle. Mid-cycle pauses do not trigger partial refunds, but unused deliverables can roll over for up to 30 days once approved by Operations.\n\nSources: [Retainer_Agreement_v4.pdf - Sec 4.2] | [Ops_Handbook.md - Client Billing]",
      metrics: [
        { label: "Vector DB", value: "pgvector" },
        { label: "RBAC Check", value: "Verified" },
        { label: "Citations", value: "2 Sources" },
      ],
    },
    {
      id: "sales",
      label: "Enterprise Proposal Pricing",
      inputTitle: "Internal Staff Query (Role: Sales Executive)",
      inputBody:
        '"What is our minimum pricing and payment milestone split for a custom React Native + Web ERP build?"',
      steps: [
        "Verified user RBAC role: Sales_Exec (access granted to 2026_Rate_Card)",
        "pgvector retrieved 2026_Engineering_Pricing_Matrix.pdf (p. 2)",
        "Checked milestone rules & cloud hosting exclusions",
        "Returned exact sales-ready breakdown",
      ],
      outputTitle: "Company Brain Answer (Grounded in Internal Docs)",
      outputBody:
        "Minimum scope for Custom Web + React Native MVP starts at N850,000 - N1,500,000+ depending on third-party integrations. Standard milestone split is 50% kickoff, 30% staging sign-off, 20% production handover. Cloud/API runtime fees are billed directly to the client.\n\nSources: [2026_Engineering_Pricing_Matrix.pdf - p. 2]",
      metrics: [
        { label: "Vector DB", value: "pgvector" },
        { label: "Hallucination", value: "0% (Cited)" },
        { label: "Speed", value: "1.3 sec" },
      ],
    },
  ],
};

const COMPARISON_ROWS = [
  {
    feature: "Core Architecture",
    nocode: "Fragile Zapier / Make webhooks that break silently when APIs change",
    cowboy: "Production Next.js, Node/Python backends, PostgreSQL & pgvector",
  },
  {
    feature: "Security & Permissions",
    nocode: "Shared API keys, zero role-based access control (RBAC)",
    cowboy: "Enterprise auth, strict RBAC, audit logs, isolated client databases",
  },
  {
    feature: "Ownership & Monthly Tax",
    nocode: "Locked into rising per-task Zapier/SaaS subscriptions forever",
    cowboy: "You own 100% of the source code & pay only raw cloud/LLM tokens",
  },
  {
    feature: "Payments & Local Rails",
    nocode: "Struggles with Paystack, Nigerian transfers & multi-currency splits",
    cowboy: "Native Paystack, Flutterwave, Stripe & WhatsApp Cloud API integration",
  },
  {
    feature: "Custom Admin Dashboard",
    nocode: "Google Sheets hacks and messy Airtable tabs",
    cowboy: "Branded web/mobile operations portal built for your exact team",
  },
];

const PRICING = {
  NGN: [
    {
      name: "AI Workflow Sprint",
      badge: "Fastest ROI",
      price: "₦750,000",
      timeline: "10-Day Delivery",
      desc: "Deploy 1 production AI agent on WhatsApp, Email, or Web to automate lead qualification, bookings, or invoicing.",
      featured: false,
      items: [
        "1 Production AI Agent (WhatsApp Cloud API / Email / Web)",
        "Direct Paystack or Flutterwave payment link automation",
        "CRM lead capture + instant staff escalation handoff",
        "Custom PostgreSQL logging & conversation history",
        "100% code ownership - zero monthly agency software tax",
      ],
      waMsg: "Hi Sales Cowboy! I want to scope the N750,000 AI Workflow Sprint for my business.",
    },
    {
      name: "Custom AI Operations Suite",
      badge: "Most Popular",
      price: "₦1,800,000",
      timeline: "3-Week Delivery",
      desc: "Full-stack internal AI system: combine WhatsApp/Email agents with a Company Brain RAG Hub or Document Auditor.",
      featured: true,
      items: [
        "Everything in AI Workflow Sprint, plus:",
        "Company Brain (pgvector RAG) OR Document/Waybill Audit Engine",
        "Custom Next.js Admin Dashboard with Role-Based Access (RBAC)",
        "Multi-channel automation (WhatsApp + Email + Internal Alerts)",
        "ERP / Inventory / Booking Calendar database integration",
        "Team onboarding workshop + 30 days priority engineering support",
      ],
      waMsg: "Hi Sales Cowboy! I want a proposal for the N1,800,000 Custom AI Operations Suite.",
    },
    {
      name: "Enterprise AI Platform",
      badge: "Bespoke Architecture",
      price: "₦3,500,000+",
      timeline: "4 to 6 Weeks",
      desc: "Multi-agent autonomous infrastructure for logistics firms, real estate groups, clinics, and multi-branch enterprises.",
      featured: false,
      items: [
        "Multiple specialized AI agents across sales, ops & finance",
        "Custom Web + React Native Mobile App integration",
        "Dedicated cloud deployment (Cloudflare / AWS / Railway)",
        "Automated financial reconciliation & executive reporting",
        "Ongoing SLA & quarterly model optimization option",
      ],
      waMsg: "Hi Sales Cowboy! We need a bespoke Enterprise AI Platform proposal (N3.5M+ tier).",
    },
  ],
  USD: [
    {
      name: "AI Workflow Sprint",
      badge: "Fastest ROI",
      price: "$3,500",
      timeline: "10-Day Delivery",
      desc: "Ship 1 production-grade AI agent integrated directly into your CRM, Stripe, Slack, WhatsApp, or Email.",
      featured: false,
      items: [
        "1 Production AI Agent (Email / WhatsApp / Web / Slack)",
        "Live database read/write + Stripe / CRM API integration",
        "Clean TypeScript/Python codebase (no brittle Zapier chains)",
        "Admin observability dashboard & human handoff triggers",
        "Full IP & GitHub repository ownership on handover",
      ],
      waMsg: "Hi Sales Cowboy! I'd like to book a discovery call for the $3,500 AI Workflow Sprint.",
    },
    {
      name: "Custom AI Operations Suite",
      badge: "Most Popular",
      price: "$7,500",
      timeline: "3 to 4 Weeks",
      desc: "End-to-end internal AI portal with pgvector RAG knowledge base, automated document auditing, and RBAC.",
      featured: true,
      items: [
        "Everything in AI Workflow Sprint, plus:",
        "Internal Company Brain (PostgreSQL + pgvector) OR Document Auditor",
        "Custom Next.js Executive Portal with full RBAC & audit logs",
        "Multi-agent workflow orchestration across sales & ops",
        "Automated QA evals to prevent hallucinations in production",
        "Team training + 30 days post-launch engineering SLA",
      ],
      waMsg: "Hi Sales Cowboy! I'd like to discuss the $7,500 Custom AI Operations Suite.",
    },
    {
      name: "Embedded AI Engineering",
      badge: "Enterprise Scale",
      price: "$12,500+",
      timeline: "4 to 8 Weeks",
      desc: "Dedicated senior full-stack AI engineering for funded startups and mid-market B2B teams scaling autonomous operations.",
      featured: false,
      items: [
        "Full-stack custom AI product or multi-department automation",
        "Custom ERP, Warehouse, HubSpot/Salesforce & Stripe connectors",
        "Private VPC / Cloudflare / AWS deployment & security hardening",
        "Mobile & web companion apps for field or ops teams",
        "Optional monthly optimization & model-upgrade retainer",
      ],
      waMsg: "Hi Sales Cowboy! We're interested in Embedded AI Engineering ($12,500+ tier).",
    },
  ],
};

export default function AiAgencyClient() {
  const [activeTab, setActiveTab] = useState<DemoTab>("concierge");
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [currency, setCurrency] = useState<CurrencyMode>("NGN");

  const scenarios = DEMO_SCENARIOS[activeTab];
  const currentScenario = scenarios[scenarioIdx] || scenarios[0];

  const handleTabChange = (tab: DemoTab) => {
    setActiveTab(tab);
    setScenarioIdx(0);
    setRunning(false);
  };

  const handleRunSimulation = (idx: number) => {
    setScenarioIdx(idx);
    setRunning(true);
    setTimeout(() => setRunning(false), 380);
  };

  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] antialiased selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="pt-32 pb-20 md:pt-44 md:pb-28 border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] mb-7">
              <Cpu className="w-3.5 h-3.5" />
              Sales Cowboy AI Engineering Arm
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.98] text-[#111111] max-w-5xl">
              Production AI Systems.{" "}
              <span className="inline-block bg-[#F5D01E] border-2 border-[#111111] rounded-2xl px-3 py-0.5 mt-1">
                Engineered
              </span>{" "}
              Not Glued Together.
            </h1>

            <p className="mt-7 text-lg md:text-2xl text-[#4A4943] max-w-3xl leading-relaxed font-medium">
              We build custom WhatsApp &amp; Email AI agents, document audit engines, and internal RAG portals backed by real full-stack software (Next.js, PostgreSQL, RBAC) - for ambitious businesses in Nigeria and worldwide.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#live-demos"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F5D01E] px-8 py-4 text-sm font-black uppercase tracking-wider shadow-[5px_5px_0px_#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Test Interactive AI Demos
              </a>
              <a
                href={waUrl(
                  "Hi Sales Cowboy! I saw your /ai engineering page and want to discuss an AI automation system for our business."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-white text-[#111111] px-8 py-4 text-sm font-black uppercase tracking-wider shadow-[5px_5px_0px_#111111] hover:bg-[#F5D01E] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Book a 15-Min AI Audit
              </a>
            </div>

            {/* Tech Stack Proof Strip */}
            <div className="mt-14 pt-8 border-t-2 border-[#111111]/15 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider">
              <span className="text-[#787770] mr-2">Production Stack:</span>
              {[
                "Next.js & TypeScript",
                "PostgreSQL + pgvector",
                "WhatsApp Cloud API",
                "OpenAI & Claude APIs",
                "Paystack & Stripe",
                "Strict RBAC Auth",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border-2 border-[#111111] bg-white px-3.5 py-1.5 text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE LIVE AI DEMO SANDBOX */}
        <section
          id="live-demos"
          className="py-20 md:py-28 bg-[#111111] text-[#F4F3EB] border-b-2 border-[#111111]"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5D01E] text-[#111111] px-3.5 py-1 text-xs font-black uppercase tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Interactive Architecture Demos
                </span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                  See How Our AI Systems Think &amp; Execute
                </h2>
              </div>
              <p className="text-sm md:text-base text-[#D4D2C7] max-w-md">
                Click any agent module below and trigger real business scenarios to inspect the exact pipeline, database calls, and output.
              </p>
            </div>

            {/* 3 Agent Module Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                {
                  id: "concierge" as DemoTab,
                  icon: Bot,
                  title: "01. WhatsApp & Email Concierge",
                  sub: "Bookings, Orders, Paystack & CRM",
                },
                {
                  id: "auditor" as DemoTab,
                  icon: FileSearch,
                  title: "02. Waybill & BoQ Auditor",
                  sub: "PDF/Excel Extraction & Fraud Alerts",
                },
                {
                  id: "brain" as DemoTab,
                  icon: Database,
                  title: "03. Company Brain (RAG)",
                  sub: "Internal SOP Search with RBAC",
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`text-left rounded-2xl border-2 p-5 transition-all cursor-pointer ${
                      active
                        ? "bg-[#F5D01E] text-[#111111] border-[#F5D01E] shadow-[5px_5px_0px_#FFFFFF]"
                        : "bg-[#1A1A1A] text-[#F4F3EB] border-white/20 hover:border-[#F5D01E]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-black uppercase tracking-wider">
                        {tab.title}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-semibold ${
                        active ? "text-[#111111]/80" : "text-[#A8A69E]"
                      }`}
                    >
                      {tab.sub}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Scenario Selector Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-[#A8A69E] mr-2">
                Select Scenario:
              </span>
              {scenarios.map((sc, i) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleRunSimulation(i)}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border-2 transition-all cursor-pointer ${
                    scenarioIdx === i
                      ? "bg-white text-[#111111] border-white"
                      : "bg-transparent text-[#F4F3EB] border-white/30 hover:border-[#F5D01E]"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            {/* Sandbox Display Window */}
            <div className="rounded-3xl border-2 border-[#F5D01E] bg-[#181818] p-6 md:p-8 shadow-[8px_8px_0px_#F5D01E]">
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Input + Pipeline Trace */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="rounded-2xl border border-white/15 bg-[#111111] p-5">
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#F5D01E] mb-2">
                      {currentScenario.inputTitle}
                    </div>
                    <p className="text-sm md:text-base text-white font-medium leading-relaxed">
                      {currentScenario.inputBody}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#111111] p-5">
                    <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-[#A8A69E] mb-3">
                      <Terminal className="w-3.5 h-3.5 text-[#F5D01E]" />
                      Backend Execution Pipeline
                    </div>
                    <ol className="space-y-2.5">
                      {currentScenario.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4D2C7] font-mono"
                        >
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F5D01E] text-[#111111] font-black text-[11px] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Right Column: Production Output + Metrics */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                  <div
                    className={`rounded-2xl border-2 border-[#F5D01E] bg-[#22221E] p-5 md:p-6 transition-opacity duration-200 ${
                      running ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#F5D01E]">
                        {currentScenario.outputTitle}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5D01E]/20 text-[#F5D01E] px-2.5 py-0.5 text-[10px] font-black uppercase">
                        Live Production Output
                      </span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm md:text-base text-white leading-relaxed">
                      {currentScenario.outputBody}
                    </pre>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {currentScenario.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-white/15 bg-[#111111] p-4 text-center"
                      >
                        <div className="text-lg sm:text-xl font-black text-[#F5D01E]">
                          {m.value}
                        </div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#A8A69E] mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={waUrl(
                      `Hi Sales Cowboy! I tested the "${currentScenario.label}" AI demo on your website and want to build something similar for my company.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] py-4 px-6 text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    Build This For Your Business
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY FULL-STACK AI VS NO-CODE AGENCIES */}
        <section className="py-20 md:py-28 bg-white border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="max-w-3xl mb-12">
              <span className="inline-block text-xs font-black uppercase tracking-widest text-[#B45309] mb-2">
                Our Engineering Moat
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111111]">
                Why Companies Switch From No-Code AI Agencies To Us
              </h2>
            </div>

            <div className="rounded-3xl border-2 border-[#111111] overflow-hidden shadow-[6px_6px_0px_#111111]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#111111] text-[#F4F3EB] border-b-2 border-[#111111]">
                      <th className="py-4 px-6 font-black uppercase tracking-wider w-1/4">
                        Capability
                      </th>
                      <th className="py-4 px-6 font-black uppercase tracking-wider text-[#A8A69E] w-[37.5%]">
                        Typical No-Code / Zapier AI Shop
                      </th>
                      <th className="py-4 px-6 font-black uppercase tracking-wider text-[#F5D01E] w-[37.5%]">
                        Sales Cowboy AI Engineering
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-[#111111]/10">
                    {COMPARISON_ROWS.map((row, idx) => (
                      <tr
                        key={row.feature}
                        className={idx % 2 === 0 ? "bg-white" : "bg-[#F4F3EB]/70"}
                      >
                        <td className="py-4 px-6 font-black text-[#111111]">
                          {row.feature}
                        </td>
                        <td className="py-4 px-6 text-[#4A4943]">
                          <div className="flex items-start gap-2">
                            <X className="w-4 h-4 text-red-600 shrink-0 mt-0.5" strokeWidth={3} />
                            <span>{row.nocode}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-[#111111] font-bold">
                          <div className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" strokeWidth={3} />
                            <span>{row.cowboy}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* DUAL-CURRENCY PRICING (NGN / USD) */}
        <section id="ai-pricing" className="py-20 md:py-28 bg-[#F4F3EB] border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="inline-block rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1 text-xs font-black uppercase tracking-wider mb-4">
                  Transparent Engineering Tiers
                </span>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111111]">
                  Fixed-Scope AI Builds. 100% Ownership.
                </h2>
              </div>

              {/* Currency Toggle */}
              <div className="inline-flex p-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] self-start">
                <button
                  type="button"
                  onClick={() => setCurrency("NGN")}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    currency === "NGN"
                      ? "bg-[#111111] text-[#F5D01E]"
                      : "text-[#111111] hover:bg-[#F4F3EB]"
                  }`}
                >
                  Nigeria (NGN ₦)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    currency === "USD"
                      ? "bg-[#111111] text-[#F5D01E]"
                      : "text-[#111111] hover:bg-[#F4F3EB]"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  International (USD $)
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
              {PRICING[currency].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-3xl border-2 border-[#111111] p-8 flex flex-col justify-between ${
                    plan.featured
                      ? "bg-[#111111] text-[#F4F3EB] shadow-[8px_8px_0px_#F5D01E]"
                      : "bg-white text-[#111111] shadow-[6px_6px_0px_#111111]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider border border-[#111111] ${
                          plan.featured
                            ? "bg-[#F5D01E] text-[#111111]"
                            : "bg-[#F4F3EB] text-[#111111]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span
                        className={`text-xs font-bold uppercase ${
                          plan.featured ? "text-[#A8A69E]" : "text-[#787770]"
                        }`}
                      >
                        {plan.timeline}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black uppercase tracking-tight">
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        plan.featured ? "text-[#D4D2C7]" : "text-[#4A4943]"
                      }`}
                    >
                      {plan.desc}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span
                        className={`text-4xl md:text-5xl font-black tracking-tight ${
                          plan.featured ? "text-[#F5D01E]" : "text-[#111111]"
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-xs font-bold uppercase ${
                          plan.featured ? "text-[#A8A69E]" : "text-[#787770]"
                        }`}
                      >
                        / One-Time
                      </span>
                    </div>

                    <div
                      className={`my-6 border-t-2 ${
                        plan.featured ? "border-white/15" : "border-[#111111]/15"
                      }`}
                    />

                    <ul className="space-y-3 text-sm">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <span className="w-5 h-5 rounded-md bg-[#F5D01E] border border-[#111111] text-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t-2 border-current/15">
                    <a
                      href={waUrl(plan.waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full border-2 py-4 px-5 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors ${
                        plan.featured
                          ? "bg-[#F5D01E] border-[#F5D01E] text-[#111111] hover:bg-white hover:border-white"
                          : "bg-[#111111] border-[#111111] text-[#F4F3EB] hover:bg-[#F5D01E] hover:text-[#111111]"
                      }`}
                    >
                      Scope {plan.name}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Footer Note */}
            <div className="mt-10 rounded-2xl border-2 border-[#111111] bg-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm font-bold text-[#111111]">
                <ShieldCheck className="w-5 h-5 text-[#B45309] shrink-0" />
                <span>
                  Zero recurring agency software markup. You pay only raw API/cloud runtime (~$10-$40/mo depending on volume).
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#B45309] shrink-0">
                <Lock className="w-4 h-4" />
                NDA &amp; Full IP Transfer Included
              </div>
            </div>
          </div>
        </section>

        {/* HOW WE SHIP */}
        <section className="py-20 md:py-24 bg-[#111111] text-[#F4F3EB] border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <span className="inline-block text-xs font-black uppercase tracking-widest text-[#F5D01E] mb-3">
              3-Step Deployment
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-12">
              From Bottleneck To Live Production
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: "01",
                  icon: Zap,
                  title: "Workflow Audit (48 Hours)",
                  text: "We map your highest-cost manual bottleneck (slow WhatsApp leads, document errors, or scattered SOPs) and lock down a fixed-price technical spec.",
                },
                {
                  num: "02",
                  icon: Cpu,
                  title: "Engineering Sprint (10-21 Days)",
                  text: "We build the AI agent, PostgreSQL/pgvector schema, API connectors, and admin portal with strict guardrails and real-world test cases.",
                },
                {
                  num: "03",
                  icon: ShieldCheck,
                  title: "Production Handover",
                  text: "We deploy on your cloud account, train your staff, and transfer full code ownership so your AI system compounds ROI every month.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="rounded-3xl border-2 border-white/20 bg-[#1A1A1A] p-8"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5D01E] text-[#111111] font-black text-sm">
                        {step.num}
                      </span>
                      <Icon className="w-6 h-6 text-[#F5D01E]" />
                    </div>
                    <h3 className="text-xl font-black uppercase text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#D4D2C7] leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
      <WhatsAppButton message="Hi Sales Cowboy! I'm on your /ai page and want to discuss a custom AI automation system." />
    </div>
  );
}

