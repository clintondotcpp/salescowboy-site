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
  Sparkles,
  PhoneCall,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/2348104933232?text=Hi%20Sales%20Cowboy!%20I%20want%20to%20book%20a%20discovery%20call%20for%20my%20business.";

const PORTFOLIO_SITES = [
  {
    name: "Consilietal Realty",
    headline: "LUXURY REAL ESTATE PORTAL BUILT TO CONVERT LAGOS & DIASPORA BUYERS",
    image: "/portfolio/consilietal-realty.jpg",
    tags: ["REAL ESTATE", "WEB DESIGN", "LEAD FUNNEL"],
    href: "/solutions/real-estate-proptech-apps/",
  },
  {
    name: "Busymann.com",
    headline: "HIGH-SPEED E-COMMERCE STORE FOR GAME CONTROLLERS & SMART GEAR",
    image: "/portfolio/busymann.jpg",
    tags: ["E-COMMERCE", "PAYSTACK", "NEXT.JS"],
    href: "/solutions/ecommerce-mobile-apps-nigeria/",
  },
  {
    name: "MRO Mall",
    headline: "COOKWARE & KITCHEN APPLIANCES STORE WITH WHATSAPP CHECKOUT",
    image: "/portfolio/mro-mall.jpg",
    tags: ["ONLINE STORE", "CATALOG", "WHATSAPP"],
    href: "/ecommerce/",
  },
  {
    name: "Atep Solar Solutions",
    headline: "CLEAN ENERGY & SOLAR INSTALLATION LEAD GENERATION WEBSITE",
    image: "/portfolio/atep-solar.jpg",
    tags: ["SOLAR ENERGY", "LOCAL SEO", "WEB BUILD"],
    href: "/seo/",
  },
  {
    name: "Teo Biggs Construction",
    headline: "EXECUTIVE WEB PRESENCE FOR A LEADING LEKKI CONSTRUCTION FIRM",
    image: "/portfolio/teo-biggs.jpg",
    tags: ["CONSTRUCTION", "SEO", "LAGOS"],
    href: "/web-development-lagos/",
  },
  {
    name: "Teekeh Trips Ltd",
    headline: "ELITE GLOBAL MOBILITY, VISAS & CURATED TRAVEL BOOKING SITE",
    image: "/portfolio/teekeh-trips.jpg",
    tags: ["TRAVEL", "CONVERSION UI", "DEVELOPMENT"],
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
    label: "WEB & MOBILE APPS",
    summary:
      "Websites, Paystack e-commerce stores, and React Native mobile apps that actually convert — not just look good.",
    image: "/portfolio/consilietal-realty.jpg",
    caption: "Consilietal Realty — Luxury Real Estate Platform",
    href: "/software-development/",
  },
  {
    id: "automation",
    label: "WHATSAPP AI & CRM",
    summary:
      "Automated Lead-to-WhatsApp sales pipelines and 24/7 AI booking concierges so no high-ticket buyer ever waits.",
    image: "/portfolio/teekeh-trips.jpg",
    caption: "Automated Enquiry & Booking Conversion Flows",
    href: "/crm-ai-automation/",
  },
  {
    id: "seo",
    label: "SEO & PAID FUNNELS",
    summary:
      "Google Search, Local Maps (GBP), and Meta/Google ad funnels engineered to turn your site into a 24/7 inbound engine.",
    image: "/portfolio/teo-biggs.jpg",
    caption: "Teo Biggs Construction — Ranked for Lekki Searches",
    href: "/seo/",
  },
];

const SPRINT_STEPS = [
  {
    tab: "DAY 1",
    num: "01",
    title: "STRATEGY & SCOPE",
    body: "We map your Nigerian buyer journey, offers, Paystack/WhatsApp flow, and exact SEO keywords before a single pixel is pushed.",
    sub: "Your product, audience, competitors, and conversion goals — locked in a fixed proposal.",
  },
  {
    tab: "DAYS 2–4",
    num: "02",
    title: "COPY & WIREFRAMES",
    body: "Sharp, objection-crushing copywriting paired with high-contrast UI screens designed to make your business look like the category leader.",
    sub: "Zero generic templates. Every section answers what high-ticket buyers ask before paying.",
  },
  {
    tab: "WEEK 2",
    num: "03",
    title: "ENGINEERING SPRINT",
    body: "Clean Next.js, React Native, and PostgreSQL development with Paystack checkout, admin CMS, and automated WhatsApp lead routing.",
    sub: "Weekly live staging links so you test every screen directly on your phone.",
  },
  {
    tab: "WEEK 3–4",
    num: "04",
    title: "SEO, QA & LAUNCH",
    body: "Technical SEO, Google Search Console indexing, LocalBusiness schema, speed tuning (95+ Lighthouse), and live production handover.",
    sub: "100% source code and domain ownership transferred to your team.",
  },
];

const TESTIMONIALS = [
  {
    name: "Drenopav Floors",
    role: "Industrial & Decorative Flooring, Lagos",
    quote:
      "Sales Cowboy rebuilt our online presence and local Google SEO in a 10-day sprint. We hit #1 for Lagos flooring searches and generated ₦18M+ in inbound commercial pipeline within 90 days.",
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
    metric: "Blazing Mobile Checkout",
  },
];

const FAQS = [
  {
    q: "HOW FAST CAN YOU LAUNCH OUR WEBSITE OR APP?",
    a: "Focused business websites and landing sprints launch in 7 to 14 days. Custom web applications, e-commerce stores, and React Native mobile apps deliver in 3 to 6 weeks with weekly live staging previews.",
  },
  {
    q: "DO WE OWN 100% OF THE CODE, DOMAIN & DATA?",
    a: "Yes — 100%. Every domain, cloud account, GitHub repository, and database belongs exclusively to your company upon milestone completion. Zero vendor lock-in.",
  },
  {
    q: "DO YOU INTEGRATE PAYSTACK, MONIEPOINT & WHATSAPP AUTOMATION?",
    a: "Yes. Every e-commerce store, booking platform, and SaaS app we build supports Nigerian payment rails (Paystack, Flutterwave, Moniepoint, virtual accounts) plus automated Lead-to-WhatsApp routing.",
  },
  {
    q: "CAN YOU HELP US RANK ON GOOGLE & RUN ADS AFTER LAUNCH?",
    a: "Absolutely. Our monthly SEO & Paid Ad retainers (starting at ₦100k/month) cover keyword-researched blog publishing, weekly Google Business Profile (GBP) management, and conversion-tracked Meta/Google Ads.",
  },
  {
    q: "HOW DOES PAYMENT WORK?",
    a: "Every project is fixed-scope with transparent Naira milestones — typically 50% or 60% mobilization to kick off, and the balance upon staging demo and production handover.",
  },
  {
    q: "WILL OUR TEAM BE ABLE TO UPDATE CONTENT & BLOG POSTS OURSELVES?",
    a: "Yes. We build clean Admin CMS dashboards so your staff can edit listings, publish SEO blog articles, and track leads without touching a line of code.",
  },
];

export default function SupafastHome() {
  const [activePillar, setActivePillar] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllWork, setShowAllWork] = useState(false);

  const visiblePortfolio = showAllWork ? PORTFOLIO_SITES : PORTFOLIO_SITES.slice(0, 6);
  const currentPillar = CORE_PILLARS[activePillar];
  const currentStep = SPRINT_STEPS[activeStep];

  return (
    <div className="bg-[#F4F3EB] text-[#111111]">
      {/* =================================================================
          01. HERO SECTION (SUPAFAST EDITORIAL IVORY + YELLOW PILLS)
         ================================================================= */}
      <section className="pt-28 md:pt-36 pb-14 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          {/* Starburst Accent Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-widest mb-6 shadow-[2px_2px_0px_#111111]">
            <Sparkles className="w-3.5 h-3.5" />
            Digital Systems &amp; Growth Partner for Nigerian Brands
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-black uppercase tracking-tight leading-[1.03] text-[#111111] max-w-5xl mx-auto">
            LAUNCHING, SCALING OR{" "}
            <span className="text-[#787770]">SELLING TO BIGGER BUYERS?</span>{" "}
            GET A DIGITAL SYSTEM THAT MATCHES YOUR{" "}
            <span className="inline-flex items-center gap-2">
              AMBITION
              <span className="inline-flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full bg-[#F5D01E] border-2 border-[#111111] text-[#111111] text-xl md:text-2xl shadow-[2px_2px_0px_#111111]">
                ✦
              </span>
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-[#4A4943] max-w-2xl mx-auto leading-relaxed font-medium">
            We engineer high-converting websites, Android &amp; iOS mobile apps, Lead-to-WhatsApp AI sales systems, and Google SEO funnels for Real Estate, Hospitality, E-Commerce &amp; Logistics companies.
          </p>

          {/* Dual Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#111111] bg-[#F5D01E] text-[#111111] text-xs md:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_#111111] hover:translate-y-[-2px] transition-all"
            >
              Book a Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#111111] bg-white text-[#111111] text-xs md:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_#111111] hover:bg-[#111111] hover:text-white transition-all"
            >
              Selected Work
              <ArrowUpRight className="w-4 h-4" />
            </a>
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
                    alt={`${site.name} website built by Sales Cowboy`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Trusted Industries / Client Logo Strip */}
        <div className="container mx-auto px-4 max-w-5xl mt-12 pt-8 border-t border-[#111111]/15 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#787770] mb-5">
            Trusted by ambitious Nigerian brands across Lagos, Abuja, Port Harcourt &amp; Owerri
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm md:text-base font-black uppercase tracking-tight text-[#111111]/65">
            <span>CONSILIETAL REALTY</span>
            <span>BUSYMANN.COM</span>
            <span>MRO MALL</span>
            <span>ATEP SOLAR</span>
            <span>TEO BIGGS</span>
            <span>TEEKEH TRIPS</span>
            <span>DRENOPAV FLOORS</span>
          </div>
        </div>
      </section>

      {/* =================================================================
          02. ONE-TEAM VALUE STATEMENT
         ================================================================= */}
      <section className="py-16 md:py-20 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.15]">
            ONE TEAM OWNS THE{" "}
            <span className="text-[#787770]">STRATEGY, DESIGN AND CODE,</span>{" "}
            SO YOUR TEAM STAYS FOCUSED ON CLOSING DEALS
          </h2>
          <div className="mt-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[#111111] bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#111111] hover:bg-[#111111] hover:text-[#F5D01E] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Book a Call
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. INTERACTIVE "WHAT WE DO" (3 SPECIALIST PILLARS)
         ================================================================= */}
      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-12">
            WHAT WE <span className="text-[#787770]">DO</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Selector */}
            <div className="lg:col-span-3 space-y-2.5">
              {CORE_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between ${
                    activePillar === idx
                      ? "border-[#111111] bg-[#111111] text-[#F5D01E] shadow-[3px_3px_0px_#F5D01E]"
                      : "border-[#111111]/20 bg-white/70 text-[#4A4943] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  <span>{pillar.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            {/* Center Framed Visual Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border-2 border-[#111111] bg-[#111111] p-2.5 shadow-[8px_8px_0px_#111111] -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <img
                    src={currentPillar.image}
                    alt={currentPillar.caption}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-2.5 px-2 flex items-center justify-between text-[11px] font-bold text-white/80">
                  <span>{currentPillar.caption}</span>
                  <span className="text-[#F5D01E] uppercase">Live Production</span>
                </div>
              </div>
            </div>

            {/* Right Outcome Copy */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-sm md:text-base text-[#2E2D29] font-medium leading-relaxed">
                {currentPillar.summary}
              </p>
              <Link
                href={currentPillar.href}
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#111111] underline decoration-[#F5D01E] decoration-2 underline-offset-4 hover:text-[#B45309]"
              >
                Explore {currentPillar.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          04. PORTFOLIO SHOWCASE GRID (REAL CLIENT SITES)
         ================================================================= */}
      <section id="work" className="py-16 md:py-24 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.12]">
              <span className="text-[#787770]">WEBSITES, LAUNCH PAGES,</span> AND DIGITAL SYSTEMS{" "}
              <span className="text-[#787770]">FOR TEAMS THAT NEEDED TO</span> LOOK AS SHARP AS THEIR OFFER
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visiblePortfolio.map((site) => (
              <div
                key={site.name}
                className="group rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[5px_5px_0px_#111111] hover:translate-y-[-3px] transition-all flex flex-col"
              >
                <Link href={site.href} className="block relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#111111] bg-[#111111]">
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
                      Similar Build <ArrowUpRight className="w-3.5 h-3.5" />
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
                {showAllWork ? "Show Less" : `View All ${PORTFOLIO_SITES.length} Projects`}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          05. DARK NARRATIVE BLOCK ("YOUR BUSINESS GREW. YOUR SITE DID NOT.")
         ================================================================= */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl rounded-3xl bg-[#111111] text-white px-6 sm:px-12 py-16 md:py-24 relative overflow-hidden border-2 border-[#111111]">
          <div className="max-w-2xl mx-auto text-center space-y-5 relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.08]">
              YOUR BUSINESS GREW.
              <br />
              <span className="text-[#9CA3AF]">THE WEBSITE DID NOT.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Your team is closing bigger deals, serving higher-value clients, and expanding across cities — but your online presence still looks like day one.
            </p>
            <p className="text-sm sm:text-base text-white font-semibold">
              That is not just a design problem. It is a trust and revenue problem.
            </p>
          </div>

          {/* Tilted Supafast-style Yellow Pill Stickers */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 relative z-10">
            <span className="px-4 py-2 rounded-full bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-wider -rotate-2 shadow-md">
              Zero Missed WhatsApp Leads
            </span>
            <span className="px-4 py-2 rounded-full bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-wider rotate-2 shadow-md">
              Paystack &amp; Virtual Accounts Built-In
            </span>
            <span className="px-4 py-2 rounded-full bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-wider -rotate-1 shadow-md">
              Rank #1 On Google Maps &amp; Search
            </span>
            <span className="px-4 py-2 rounded-full bg-[#F5D01E] text-[#111111] text-[11px] font-black uppercase tracking-wider rotate-1 shadow-md">
              100% Source Code &amp; IP Ownership
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          06. "WHAT YOUR SITE SHOULD BE ANSWERING" PILL STRIP
         ================================================================= */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-7">
            <div className="md:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                WHAT YOUR SITE SHOULD BE <span className="text-[#787770]">ANSWERING</span>
              </h2>
            </div>
            <div className="md:col-span-6 text-sm text-[#4A4943] font-medium">
              Most Nigerian business websites fail because they hide pricing, bury WhatsApp contact, and force buyers to guess why they should trust you.
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="px-5 py-3 rounded-xl border-2 border-[#111111] bg-white text-xs font-black uppercase tracking-wider">
              ✦ What Do You Actually Deliver?
            </span>
            <span className="px-5 py-3 rounded-xl border-2 border-[#111111] bg-[#111111] text-white text-xs font-black uppercase tracking-wider">
              ✦ Who Have You Built For?
            </span>
            <span className="px-5 py-3 rounded-xl border-2 border-[#111111] bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider">
              ✦ How Fast Can We Launch?
            </span>
            <span className="px-5 py-3 rounded-xl border-2 border-[#111111] bg-white text-xs font-black uppercase tracking-wider">
              ✦ How Do Buyers Pay In Naira?
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          07. 2-CARD SPRINT PRICING ("NOT EVERY TEAM NEEDS THE SAME SIZE SPRINT")
         ================================================================= */}
      <section id="pricing" className="py-16 md:py-24 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.08] mb-14">
            NOT EVERY TEAM NEEDS
            <br />
            THE SAME SIZE <span className="text-[#787770]">SPRINT</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Sprint Card 1 (White / Light) */}
            <div className="relative rounded-3xl border-2 border-[#111111] bg-white p-7 md:p-8 shadow-[6px_6px_0px_#111111] flex flex-col justify-between">
              <div className="absolute -top-5 -right-3 w-20 h-20 rounded-full bg-[#F5D01E] border-2 border-[#111111] flex flex-col items-center justify-center text-center rotate-12 shadow-[2px_2px_0px_#111111]">
                <span className="text-xs font-black leading-none">1-2</span>
                <span className="text-[9px] font-black uppercase">WEEKS</span>
              </div>

              <div>
                <div className="inline-block px-3.5 py-2 rounded-xl bg-[#111111] text-white text-xs font-black uppercase tracking-wider mb-5">
                  Growth Website + SEO Sprint
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#111111]">
                  ₦250,000{" "}
                  <span className="text-xs font-bold text-[#787770] uppercase">
                    (Starter from ₦75k)
                  </span>
                </div>
                <p className="text-xs text-[#4A4943] mt-2 pb-5 border-b border-[#111111]/15">
                  For Nigerian businesses that need an authoritative, fast-loading Next.js website, Google SEO foundation, and WhatsApp lead capture.
                </p>

                <ul className="mt-5 space-y-3 text-xs sm:text-sm font-medium text-[#1E1E1E]">
                  {[
                    "Custom mobile-first Next.js website & sharp sales copy",
                    "Integrated SEO Blog & Admin CMS dashboard",
                    "WhatsApp lead routing & Paystack checkout ready",
                    "Technical SEO, sitemap & Google Search Console setup",
                    "2 professional branded business emails & SSL hosting",
                    "100% code ownership & 30-day post-launch warranty",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5D01E] border border-[#111111] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="https://wa.me/2348104933232?text=Hi%20Sales%20Cowboy!%20I%20want%20to%20book%20the%20Growth%20Website%20%2B%20SEO%20Sprint."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#111111] bg-[#F4F3EB] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-[#111111] hover:text-[#F5D01E] transition-colors"
                >
                  Book This Sprint <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Sprint Card 2 (Dark / Featured) */}
            <div className="relative rounded-3xl border-2 border-[#111111] bg-[#111111] text-white p-7 md:p-8 shadow-[6px_6px_0px_#F5D01E] flex flex-col justify-between">
              <div className="absolute -top-5 -right-3 w-20 h-20 rounded-full bg-[#F5D01E] border-2 border-[#111111] text-[#111111] flex flex-col items-center justify-center text-center -rotate-12 shadow-[2px_2px_0px_#111111]">
                <span className="text-xs font-black leading-none">4-6</span>
                <span className="text-[9px] font-black uppercase">WEEKS</span>
              </div>

              <div>
                <div className="inline-block px-3.5 py-2 rounded-xl bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider mb-5">
                  Custom App, ERP &amp; AI System
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#F5D01E]">
                  ₦750,000+{" "}
                  <span className="text-xs font-bold text-white/60 uppercase">
                    fixed milestones
                  </span>
                </div>
                <p className="text-xs text-white/75 mt-2 pb-5 border-b border-white/15">
                  For founders &amp; teams building Web + Android/iOS Mobile Apps, Real Estate/Affiliate platforms, Logistics PWAs, School ERPs, or 24/7 WhatsApp AI Concierges.
                </p>

                <ul className="mt-5 space-y-3 text-xs sm:text-sm font-medium text-white/90">
                  {[
                    "Cross-platform Android & iOS Mobile App (React Native)",
                    "Custom Web Portal, Multi-Role Admin & PostgreSQL DB",
                    "Automated Paystack, Virtual Accounts & Split Payouts",
                    "24/7 WhatsApp AI Concierge & CRM lead automation",
                    "Google Play & Apple App Store build delivery",
                    "Dedicated lead engineer, training & 30-day SLA warranty",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5D01E] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#111111] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="https://wa.me/2348104933232?text=Hi%20Sales%20Cowboy!%20I%20want%20a%20proposal%20for%20a%20Custom%20Web%20%2F%20Mobile%20App%20%26%20AI%20System."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#F5D01E] bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-white hover:border-white transition-colors"
                >
                  Request Custom Proposal <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-center text-xs font-semibold text-[#787770] mt-8">
            Need Monthly SEO, GBP &amp; Paid Ads? Retainers start at <strong className="text-[#111111]">₦100,000 / month</strong>. Every project is fixed-scope and quoted after a short call.
          </p>
        </div>
      </section>

      {/* =================================================================
          08. "FAST DOESN'T HAVE TO LOOK RUSHED" STEPPER
         ================================================================= */}
      <section className="py-16 md:py-24 border-t border-[#111111]/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-8">
            <div className="md:col-span-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
                FAST <span className="text-[#787770]">DOESN&apos;T HAVE TO LOOK</span> RUSHED
              </h2>
            </div>
            <div className="md:col-span-6 text-sm text-[#4A4943] font-medium">
              Built for Nigerian founders who cannot wait 6 months for an agency that outsources your code to strangers.
            </div>
          </div>

          {/* Pill Step Tabs */}
          <div className="flex flex-wrap gap-2 mb-5">
            {SPRINT_STEPS.map((step, idx) => (
              <button
                key={step.tab}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`px-4 py-1.5 rounded-full border-2 border-[#111111] text-[11px] font-black uppercase tracking-wider transition-all ${
                  activeStep === idx
                    ? "bg-[#F5D01E] text-[#111111] shadow-[2px_2px_0px_#111111]"
                    : "bg-white text-[#4A4943] hover:bg-[#111111] hover:text-white"
                }`}
              >
                {step.tab}
              </button>
            ))}
          </div>

          {/* Big Editorial Step Card */}
          <div className="relative rounded-3xl border-2 border-[#111111] bg-white p-8 md:p-12 shadow-[6px_6px_0px_#111111]">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111]">
                {currentStep.title}
              </h3>
              <span className="text-5xl md:text-7xl font-black text-[#111111]/10 leading-none select-none">
                {currentStep.num}
              </span>
            </div>
            <p className="mt-6 text-base md:text-lg font-bold text-[#111111] max-w-2xl leading-relaxed">
              {currentStep.body}
            </p>
            <p className="mt-3 text-sm text-[#6B6A64] max-w-xl">{currentStep.sub}</p>

            <div className="mt-8 flex items-center justify-between">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#111111] bg-[#111111] text-white text-xs font-black uppercase tracking-wider hover:bg-[#F5D01E] hover:text-[#111111] transition-colors"
              >
                Start Day 1 <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <div className="hidden sm:flex items-center justify-center w-16 h-16 rounded-full bg-[#F5D01E] border-2 border-[#111111] font-black text-xs rotate-6 shadow-[2px_2px_0px_#111111]">
                100% IP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          09. DARK TESTIMONIALS SECTION
         ================================================================= */}
      <section id="case-studies" className="py-12 px-4">
        <div className="container mx-auto max-w-6xl rounded-3xl bg-[#111111] text-white px-6 sm:px-10 py-14 md:py-20 border-2 border-[#111111]">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
              DON&apos;T BELIEVE <span className="text-[#F5D01E]">US?</span>
              <br />
              HERE&apos;S WHAT FOUNDERS ARE <span className="text-[#F5D01E]">SAYING</span>
            </h2>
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

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-sm font-black uppercase tracking-wider">
              LAUNCHING SOON? LET&apos;S GET <span className="text-[#F5D01E]">YOUR SYSTEM READY</span>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-white transition-colors"
            >
              Book a Call <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. BOLD FULL-WIDTH YELLOW CTA BANNER
         ================================================================= */}
      <section className="py-10 px-4">
        <div className="container mx-auto max-w-6xl rounded-3xl border-2 border-[#111111] bg-[#F5D01E] text-[#111111] px-6 sm:px-12 py-14 md:py-20 text-center relative overflow-hidden shadow-[6px_6px_0px_#111111]">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.06] max-w-3xl mx-auto">
            YOUR BUSINESS ALREADY LEVELED UP. MAKE YOUR WEBSITE CATCH UP.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-semibold text-[#111111]/80 max-w-xl mx-auto">
            If buyers still need a 20-minute explanation just to trust your offer, your site is doing too little of the selling.
          </p>
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F5D01E] text-xs md:text-sm font-black uppercase tracking-wider hover:bg-white hover:text-[#111111] transition-colors"
            >
              Book a Call &amp; Get Proposal <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Diagonal Ticker Bar */}
          <div className="mt-10 -mx-12 bg-[#111111] text-[#F5D01E] py-2.5 text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap overflow-hidden">
            WEB &amp; MOBILE APPS &bull; WHATSAPP AI AUTOMATION &bull; PAYSTACK E-COMMERCE &bull; GOOGLE SEO &amp; GBP &bull; REAL ESTATE &amp; HOSPITALITY SYSTEMS &bull;
          </div>
        </div>
      </section>

      {/* =================================================================
          11. "QUESTIONS FOUNDERS ASK US" BORDERED ACCORDION
         ================================================================= */}
      <section id="faq" className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-center text-3xl sm:text-4xl font-black uppercase tracking-tight mb-10">
            QUESTIONS FOUNDERS <span className="text-[#787770]">ASK US</span>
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
