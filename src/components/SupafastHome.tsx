"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Minus,
  Star,
  Zap,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/2348104933232?text=Hi%20Sales%20Cowboy!%20I%20want%20to%20discuss%20a%20digital%20project%20for%20my%20business.";

const PORTFOLIO_SITES = [
  {
    name: "Consilietal Realty",
    headline: "LUXURY REAL ESTATE PORTAL FOR LAGOS & DIASPORA BUYERS",
    image: "/portfolio/consilietal-realty.jpg",
    tags: ["REAL ESTATE", "WEB PORTAL", "LEAD FUNNEL"],
    href: "/solutions/real-estate-proptech-apps/",
  },
  {
    name: "Busymann.com",
    headline: "FAST E-COMMERCE STORE FOR GAME CONTROLLERS & SMART GEAR",
    image: "/portfolio/busymann.jpg",
    tags: ["E-COMMERCE", "PAYSTACK", "NEXT.JS"],
    href: "/solutions/ecommerce-mobile-apps-nigeria/",
  },
  {
    name: "MRO Mall",
    headline: "COOKWARE & KITCHEN APPLIANCES STORE WITH WHATSAPP ORDERS",
    image: "/portfolio/mro-mall.jpg",
    tags: ["ONLINE STORE", "CATALOG", "WHATSAPP"],
    href: "/ecommerce/",
  },
  {
    name: "Atep Solar Solutions",
    headline: "CLEAN ENERGY & SOLAR INSTALLATION LEAD GENERATION SITE",
    image: "/portfolio/atep-solar.jpg",
    tags: ["SOLAR ENERGY", "LOCAL SEO", "WEB BUILD"],
    href: "/seo/",
  },
  {
    name: "Teo Biggs Construction",
    headline: "CORPORATE WEB PRESENCE FOR A LEKKI CONSTRUCTION FIRM",
    image: "/portfolio/teo-biggs.jpg",
    tags: ["CONSTRUCTION", "LOCAL SEO", "LAGOS"],
    href: "/web-development-lagos/",
  },
  {
    name: "Teekeh Trips Ltd",
    headline: "GLOBAL MOBILITY, VISAS & CURATED TRAVEL BOOKING PORTAL",
    image: "/portfolio/teekeh-trips.jpg",
    tags: ["TRAVEL", "BOOKING UI", "DEVELOPMENT"],
    href: "/software-development/",
  },
  {
    name: "LOMI — Lyne Oladapo Ministries",
    headline: "INSTITUTIONAL MEDIA, WELFARE & GLOBAL MINISTRY PLATFORM",
    image: "/portfolio/lomi.jpg",
    tags: ["INSTITUTIONAL", "MEDIA HUB", "WEB APP"],
    href: "/software-development/",
  },
];

const CORE_PILLARS = [
  {
    id: "engineering",
    label: "01. WEB & MOBILE APPS",
    summary:
      "Custom Next.js websites, Paystack e-commerce stores, and React Native Android/iOS apps engineered in-house for Real Estate, Logistics, Schools, and Retail.",
    image: "/portfolio/consilietal-realty.jpg",
    caption: "Consilietal Realty — Lagos Real Estate Portal",
    href: "/software-development/",
  },
  {
    id: "automation",
    label: "02. WHATSAPP AI & CRM",
    summary:
      "Automated Lead-to-WhatsApp pipelines and 24/7 AI booking concierges that answer buyer questions in 3 seconds, qualify budgets, and send Paystack links automatically.",
    image: "/portfolio/teekeh-trips.jpg",
    caption: "Automated Enquiry & Booking Conversion Systems",
    href: "/crm-ai-automation/",
  },
  {
    id: "seo",
    label: "03. SEO & PAID AD FUNNELS",
    summary:
      "Technical Google SEO, weekly Google Business Profile (GBP) management, and conversion-tracked Meta & Google Ads built to bring qualified Nigerian & diaspora buyers daily.",
    image: "/portfolio/teo-biggs.jpg",
    caption: "Teo Biggs Construction — Ranked for Lekki Searches",
    href: "/seo/",
  },
];

const DELIVERY_STEPS = [
  {
    num: "01",
    title: "BLUEPRINT & FIXED QUOTE",
    body: "We map your offer, payment rails, user roles, and SEO targets into a fixed Naira milestone proposal within 24 hours.",
  },
  {
    num: "02",
    title: "INTERFACE & SALES COPY",
    body: "We design crisp, mobile-first screens and direct Nigerian-market copy that answers buyer objections before they call.",
  },
  {
    num: "03",
    title: "IN-HOUSE ENGINEERING",
    body: "Our engineers build on Next.js, React Native, and PostgreSQL with Paystack, WhatsApp API, and weekly live staging links.",
  },
  {
    num: "04",
    title: "LAUNCH, SEO & HANDOVER",
    body: "We deploy to production, connect Google Search Console, train your team, and hand over 100% of your code and accounts.",
  },
];

const TESTIMONIALS = [
  {
    name: "Drenopav Floors",
    role: "Industrial & Decorative Flooring, Lagos",
    quote:
      "Sales Cowboy rebuilt our website and local Google SEO in a 10-day sprint. We hit #1 for Lagos flooring searches and generated ₦18M+ in inbound commercial pipeline within 90 days.",
    metric: "#1 Google Rank • ₦18M+ Pipeline",
  },
  {
    name: "Consilietal Realty",
    role: "Luxury Real Estate, Lagos",
    quote:
      "Our old website looked like a generic listing page. Now diaspora and Lagos buyers immediately trust our brand, explore estates seamlessly, and book inspections straight on WhatsApp.",
    metric: "3.8x Qualified Inspection Leads",
  },
  {
    name: "Busymann.com",
    role: "E-Commerce & Smart Tech Retail",
    quote:
      "Fast turnaround, zero outsourced excuses, and clean Paystack checkout that works flawlessly on mobile. Customers order directly without asking 20 questions first.",
    metric: "Instant Mobile Paystack Checkout",
  },
];

const FAQS = [
  {
    q: "HOW LONG DOES IT TAKE TO DELIVER A WEBSITE OR APP?",
    a: "Corporate websites and launch bundles take 7 to 14 days. E-commerce stores, custom web applications, and React Native mobile apps deliver in 3 to 6 weeks with weekly staging previews.",
  },
  {
    q: "DO WE OWN 100% OF OUR SOURCE CODE, DOMAIN & DATA?",
    a: "Yes — 100%. Every domain, cloud account, GitHub repository, and database is transferred to your company upon completion. You are never locked into us.",
  },
  {
    q: "DO YOU INTEGRATE PAYSTACK, MONIEPOINT & WHATSAPP AI?",
    a: "Yes. Every store, booking engine, and software platform we build supports Nigerian payment rails (Paystack, Moniepoint, virtual accounts) plus automated Lead-to-WhatsApp routing.",
  },
  {
    q: "HOW DO YOUR MONTHLY SEO & PAID ADS RETAINERS WORK?",
    a: "Our SEO retainers start at ₦100,000/month and cover 2 SEO blog articles, weekly Google Business Profile (GBP) management, local SEO, and ongoing technical site optimization. Ad spend is paid directly to Meta/Google.",
  },
  {
    q: "HOW ARE PAYMENTS STRUCTURED?",
    a: "Every project is fixed-scope with clear Naira milestones — typically 50% or 60% mobilization to kick off, and the balance upon staging approval and live production handover.",
  },
  {
    q: "CAN OUR STAFF EDIT CONTENT & BLOG POSTS WITHOUT CODING?",
    a: "Yes. We build clean Admin CMS dashboards so your team can update listings, publish SEO articles, and review customer leads anytime.",
  },
];

export default function SupafastHome() {
  const [activePillar, setActivePillar] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllWork, setShowAllWork] = useState(false);

  const visiblePortfolio = showAllWork ? PORTFOLIO_SITES : PORTFOLIO_SITES.slice(0, 6);
  const currentPillar = CORE_PILLARS[activePillar];

  return (
    <div className="bg-[#F4F3EB] text-[#111111]">
      {/* =================================================================
          01. HERO SECTION — ORIGINAL SALES COWBOY VOICE + EDITORIAL UI
         ================================================================= */}
      <section className="pt-28 md:pt-36 pb-14 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-widest mb-6 shadow-[2px_2px_0px_#111111]">
            <Zap className="w-3.5 h-3.5" />
            Sales Cowboy Marketing Solutions &bull; Lagos &amp; Nationwide
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] font-black uppercase tracking-tight leading-[1.04] text-[#111111] max-w-5xl mx-auto">
            BUILD THE DIGITAL SYSTEM THAT{" "}
            <span className="text-[#787770]">ATTRACTS &amp; CLOSES</span>{" "}
            YOUR BIGGEST{" "}
            <span className="inline-flex items-center gap-2">
              CLIENTS
              <span className="inline-flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full bg-[#F5D01E] border-2 border-[#111111] text-[#111111] text-xl md:text-2xl shadow-[2px_2px_0px_#111111]">
                ✦
              </span>
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-[#4A4943] max-w-2xl mx-auto leading-relaxed font-medium">
            Custom web &amp; mobile apps, Lead-to-WhatsApp AI sales automation, and Google SEO funnels — engineered in-house for Nigerian Real Estate, Hospitality, E-Commerce &amp; Logistics brands.
          </p>

          {/* Dual Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#111111] bg-[#F5D01E] text-[#111111] text-xs md:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_#111111] hover:translate-y-[-2px] transition-all"
            >
              Get a Fixed Proposal
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#111111] bg-white text-[#111111] text-xs md:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_#111111] hover:bg-[#111111] hover:text-white transition-all"
            >
              See Live Work
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Compact Proof Bar */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {[
              { val: "₦50M+", lbl: "Client Pipeline Generated" },
              { val: "3.8x", lbl: "Average Verified Ad ROAS" },
              { val: "7–14 Days", lbl: "Standard Website Turnaround" },
              { val: "100%", lbl: "In-House Code & IP Ownership" },
            ].map((s) => (
              <div
                key={s.lbl}
                className="rounded-2xl border-2 border-[#111111] bg-white px-4 py-3 text-left shadow-[3px_3px_0px_#111111]"
              >
                <div className="text-xl md:text-2xl font-black text-[#111111]">{s.val}</div>
                <div className="text-[11px] font-bold text-[#6B6A64] uppercase tracking-wide mt-0.5">
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Portfolio Showcase Strip (3 Live Framed Sites) */}
        <div className="mt-12 md:mt-16 max-w-[1400px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PORTFOLIO_SITES.slice(0, 3).map((site) => (
              <Link
                key={site.name}
                href={site.href}
                className="group block rounded-2xl border-2 border-[#111111] bg-[#111111] p-2 shadow-[5px_5px_0px_#111111] hover:translate-y-[-4px] transition-all"
              >
                <div className="flex items-center gap-1.5 px-2 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-white/60 truncate">
                    {site.name}
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1E1E1E]">
                  <img
                    src={site.image}
                    alt={`${site.name} built by Sales Cowboy Marketing Solutions`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          02. INTERACTIVE 3 CORE PILLARS ("HOW WE DRIVE REVENUE")
         ================================================================= */}
      <section id="services" className="py-16 md:py-24 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#B45309] mb-2">
              Three Specialist Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
              HOW WE DRIVE <span className="text-[#787770]">REVENUE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Selector */}
            <div className="lg:col-span-4 space-y-3">
              {CORE_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border-2 text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between ${
                    activePillar === idx
                      ? "border-[#111111] bg-[#111111] text-[#F5D01E] shadow-[4px_4px_0px_#F5D01E]"
                      : "border-[#111111]/25 bg-white text-[#4A4943] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  <span>{pillar.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ))}
            </div>

            {/* Center + Right Showcase Card */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border-2 border-[#111111] bg-white p-4 sm:p-6 shadow-[6px_6px_0px_#111111] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 rounded-2xl border-2 border-[#111111] overflow-hidden bg-[#111111]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={currentPillar.image}
                      alt={currentPillar.caption}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="md:col-span-5 space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#F5D01E] border border-[#111111] text-[10px] font-black uppercase tracking-wider">
                    Core Pillar
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-[#111111]">
                    {currentPillar.label.replace(/^\d+\.\s*/, "")}
                  </h3>
                  <p className="text-sm text-[#4A4943] leading-relaxed font-medium">
                    {currentPillar.summary}
                  </p>
                  <Link
                    href={currentPillar.href}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#111111] underline decoration-[#F5D01E] decoration-2 underline-offset-4 hover:text-[#B45309]"
                  >
                    Explore This Pillar <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. SELECTED WORK PORTFOLIO GRID (ALL 7 LIVE SITES)
         ================================================================= */}
      <section id="work" className="py-16 md:py-24 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#B45309] mb-2">
                Selected Client Work
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.08]">
                BUILT &amp; SHIPPED BY <span className="text-[#787770]">SALES COWBOY</span>
              </h2>
            </div>
            <p className="text-sm text-[#4A4943] max-w-sm font-medium">
              Real production websites, online stores, and lead platforms deployed for Nigerian businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visiblePortfolio.map((site) => (
              <div
                key={site.name}
                className="group rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[5px_5px_0px_#111111] hover:translate-y-[-3px] transition-all flex flex-col"
              >
                <Link
                  href={site.href}
                  className="block relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#111111] bg-[#111111]"
                >
                  <img
                    src={site.image}
                    alt={site.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base md:text-lg font-black uppercase tracking-tight text-[#111111] leading-snug">
                      {site.headline}
                    </h3>
                    <p className="text-xs font-bold text-[#787770] mt-1">{site.name}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {site.tags.map((tag, idx) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-[#111111] ${
                            idx === 0
                              ? "bg-[#F5D01E] text-[#111111]"
                              : "bg-[#111111] text-white"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={site.href}
                      className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-[#111111] hover:text-[#B45309]"
                    >
                      View Solution <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {PORTFOLIO_SITES.length > 6 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllWork(!showAllWork)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[#111111] bg-white text-[#111111] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                {showAllWork ? "Show Fewer Projects" : `View All ${PORTFOLIO_SITES.length} Projects`}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          04. HIGH-CONTRAST DARK OUTCOME BLOCK (ORIGINAL SALES COWBOY ANGLE)
         ================================================================= */}
      <section className="py-10 px-4">
        <div className="container mx-auto max-w-6xl rounded-3xl bg-[#111111] text-white px-6 sm:px-12 py-14 md:py-20 border-2 border-[#111111]">
          <div className="max-w-3xl mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[#F5D01E] text-[#111111] text-[10px] font-black uppercase tracking-widest mb-4">
              Why Nigerian Founders Switch To Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.08]">
              STOP LOSING DEALS TO SLOW SITES,{" "}
              <span className="text-[#F5D01E]">MISSED WHATSAPP CHATS</span> &amp; 20% MIDDLEMEN.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/15 bg-[#1B1B1B] p-6 space-y-3">
              <TrendingUp className="w-6 h-6 text-[#F5D01E]" />
              <h3 className="text-base font-black uppercase">Direct Paystack Revenue</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Hotels, shortlets, and retail brands keep 100% of every Naira booked online — eliminating 15–20% OTA and marketplace commissions.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#1B1B1B] p-6 space-y-3">
              <Zap className="w-6 h-6 text-[#F5D01E]" />
              <h3 className="text-base font-black uppercase">3-Second WhatsApp AI Replies</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                In Nigeria, slow replies kill sales. Our WhatsApp AI Concierge answers enquiries 24/7, qualifies buyers, and sends checkout links instantly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#1B1B1B] p-6 space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#F5D01E]" />
              <h3 className="text-base font-black uppercase">One Accountable Team</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                No juggling a separate designer, developer, and ad buyer. One in-house team builds your system, ranks it on Google, and hands over 100% IP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          05. TRANSPARENT 3-TIER NAIRA PRICING
         ================================================================= */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#B45309] mb-2">
              Transparent Naira Packages
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.08]">
              CLEAR PRICING. <span className="text-[#787770]">ZERO GUESSWORK.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Tier 1 */}
            <div className="rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-[5px_5px_0px_#111111] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-black uppercase">
                    1–2 Weeks
                  </span>
                  <span className="text-[11px] font-bold text-[#787770] uppercase">Starter from ₦75k</span>
                </div>
                <h3 className="text-xl font-black uppercase text-[#111111]">Website + CMS &amp; SEO</h3>
                <div className="text-3xl font-black text-[#111111] mt-2">₦250,000</div>
                <p className="text-xs text-[#4A4943] mt-2 pb-5 border-b border-[#111111]/15">
                  Complete corporate website, integrated SEO blog, admin CMS, 2 professional emails, and Google Search Console setup.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm font-medium text-[#1E1E1E]">
                  {[
                    "Custom mobile-first Next.js website",
                    "Built-in SEO Blog & Admin CMS",
                    "WhatsApp lead routing & Paystack ready",
                    "2 professional branded emails & SSL",
                    "100% source code ownership",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5D01E] border border-[#111111] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border-2 border-[#111111] bg-[#F4F3EB] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-[#111111] hover:text-[#F5D01E] transition-colors"
              >
                Start Website Build <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Tier 2 (Featured Dark Card) */}
            <div className="rounded-3xl border-2 border-[#111111] bg-[#111111] text-white p-7 shadow-[6px_6px_0px_#F5D01E] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#F5D01E] text-[#111111] text-[10px] font-black uppercase">
                    Most Popular &bull; 4–6 Weeks
                  </span>
                </div>
                <h3 className="text-xl font-black uppercase text-white">Custom Web / Mobile App &amp; AI</h3>
                <div className="text-3xl font-black text-[#F5D01E] mt-2">₦750,000+</div>
                <p className="text-xs text-white/75 mt-2 pb-5 border-b border-white/15">
                  Full-stack Android/iOS mobile apps, E-Commerce stores, Real Estate portals, Logistics PWAs, School ERPs &amp; WhatsApp AI Concierges.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm font-medium text-white/90">
                  {[
                    "React Native (Android & iOS) or Next.js PWA",
                    "Multi-role Admin & PostgreSQL database",
                    "Paystack, virtual accounts & split payouts",
                    "24/7 WhatsApp AI Concierge & CRM flows",
                    "Dedicated engineer + 30-day SLA warranty",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5D01E] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border-2 border-[#F5D01E] bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-white hover:border-white transition-colors"
              >
                Request Custom Proposal <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Tier 3 */}
            <div className="rounded-3xl border-2 border-[#111111] bg-white p-7 shadow-[5px_5px_0px_#111111] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-black uppercase">
                    Monthly Growth
                  </span>
                </div>
                <h3 className="text-xl font-black uppercase text-[#111111]">SEO, GBP &amp; Paid Ads</h3>
                <div className="text-3xl font-black text-[#111111] mt-2">
                  ₦100,000 <span className="text-xs font-bold text-[#787770] uppercase">/ month</span>
                </div>
                <p className="text-xs text-[#4A4943] mt-2 pb-5 border-b border-[#111111]/15">
                  Turn Google Search, Google Maps, and Meta/Google Ads into a steady inbound customer machine every single month.
                </p>
                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm font-medium text-[#1E1E1E]">
                  {[
                    "2 keyword-researched SEO blog posts / month",
                    "Weekly Google Business Profile (GBP) updates",
                    "Local SEO & ongoing on-page optimization",
                    "Optional Meta & Google Ads management",
                    "Monthly ranking & lead performance report",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5D01E] border border-[#111111] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border-2 border-[#111111] bg-[#F4F3EB] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-[#111111] hover:text-[#F5D01E] transition-colors"
              >
                Start Monthly SEO <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          06. CLEAN 4-STEP DELIVERY PROCESS
         ================================================================= */}
      <section className="py-14 md:py-20 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-10">
            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#B45309] mb-2">
              How Engagement Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              FROM BRIEF TO LIVE <span className="text-[#787770]">IN WEEKS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border-2 border-[#111111] bg-white p-6 shadow-[4px_4px_0px_#111111] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5D01E] border border-[#111111] text-xs font-black mb-4">
                    {step.num}
                  </span>
                  <h3 className="text-base font-black uppercase tracking-tight text-[#111111] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4A4943] leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          07. CLIENT OUTCOMES (DARK BLOCK)
         ================================================================= */}
      <section id="case-studies" className="py-10 px-4">
        <div className="container mx-auto max-w-6xl rounded-3xl bg-[#111111] text-white px-6 sm:px-10 py-14 md:py-20 border-2 border-[#111111]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#F5D01E] mb-2">
                Client Outcomes
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight">
                VERIFIED RESULTS ACROSS <span className="text-[#F5D01E]">NIGERIA</span>
              </h2>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-white transition-colors self-start"
            >
              Chat on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-white/15 bg-[#1B1B1B] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex gap-1 text-[#F5D01E] mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F5D01E]" />
                    ))}
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <div className="font-black text-sm text-white uppercase">{t.name}</div>
                  <div className="text-xs text-white/60">{t.role}</div>
                  <div className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-[#F5D01E]/15 border border-[#F5D01E]/40 text-[#F5D01E] text-[10px] font-bold uppercase">
                    {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          08. COMMON QUESTIONS ACCORDION
         ================================================================= */}
      <section id="faq" className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-center text-3xl sm:text-4xl font-black uppercase tracking-tight mb-10">
            COMMON <span className="text-[#787770]">QUESTIONS</span>
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[3px_3px_0px_#111111]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-xs sm:text-sm font-black uppercase tracking-wide text-[#111111]">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#F5D01E] border border-[#111111] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[#4A4943] leading-relaxed border-t border-[#111111]/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
