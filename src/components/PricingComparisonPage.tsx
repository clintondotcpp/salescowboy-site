"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Check,
  ArrowRight,
  Clock,
  MessageCircle,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface PackageTier {
  name: string;
  badge?: string;
  price: string;
  renewalNote: string;
  tagline: string;
  featured?: boolean;
  deliverables: string[];
  whatsappMessage: string;
}

export interface ComparisonRow {
  feature: string;
  tier1: string | boolean;
  tier2: string | boolean;
}

export interface PricingComparisonProps {
  categoryBadge: string;
  title: string;
  description: string;
  tier1: PackageTier;
  tier2: PackageTier;
  comparisonRows: ComparisonRow[];
  faqs?: { q: string; a: string }[];
  defaultWhatsappMessage: string;
}

export default function PricingComparisonPage({
  categoryBadge,
  title,
  description,
  tier1,
  tier2,
  comparisonRows,
  faqs,
  defaultWhatsappMessage,
}: PricingComparisonProps) {
  const waUrl = (msg: string) =>
    `https://wa.me/2348104933232?text=${encodeURIComponent(msg)}`;

  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] antialiased selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />

      <main className="pt-32 pb-20 md:pt-40 md:pb-28">
        {/* Hero Header */}
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] mb-6">
            {categoryBadge}
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#111111] leading-[1.06]">
            {title}
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-[#4A4943] max-w-2xl mx-auto leading-relaxed font-medium">
            {description}
          </p>

          {/* Quick Trust Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-[#111111]">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-4 py-1.5 shadow-[2px_2px_0px_#111111]">
              <Clock className="w-4 h-4 text-[#B45309]" /> Delivered in 7 Days
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-4 py-1.5 shadow-[2px_2px_0px_#111111]">
              <Zap className="w-4 h-4 text-[#B45309]" /> Zero Hidden Setup Fees
            </span>
          </div>
        </div>

        {/* Side-by-Side Pricing Cards */}
        <div className="container mx-auto px-4 max-w-5xl mt-14">
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Standard */}
            <div className="rounded-3xl border-2 border-[#111111] bg-white p-7 sm:p-9 flex flex-col justify-between shadow-[6px_6px_0px_#111111]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-full border border-[#111111] bg-[#F4F3EB] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#111111]">
                    {tier1.badge || "Standard Package"}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black uppercase text-[#111111] tracking-tight">
                  {tier1.name}
                </h2>

                <p className="mt-2 text-xs sm:text-sm text-[#4A4943] leading-relaxed">
                  {tier1.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-[#111111] tracking-tight">
                    {tier1.price}
                  </span>
                  <span className="text-xs font-bold uppercase text-[#787770]">
                    / One-time
                  </span>
                </div>

                <div className="mt-2 text-xs font-bold text-[#B45309]">
                  Renewal: {tier1.renewalNote}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-[#111111]/15">
                  <div className="text-xs font-black uppercase tracking-wider text-[#111111] mb-4">
                    What&apos;s Included:
                  </div>
                  <ul className="space-y-3 text-xs sm:text-sm text-[#111111]">
                    {tier1.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-snug">
                        <div className="w-5 h-5 rounded-md border border-[#111111] bg-[#F5D01E] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#111111]" strokeWidth={3} />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-[#111111]/15 space-y-3">
                <a
                  href={waUrl(tier1.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] py-4 px-6 text-sm font-black uppercase tracking-wider hover:bg-[#F5D01E] hover:text-[#111111] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp ({tier1.price})
                </a>
                <a
                  href={`/#contact?service=${encodeURIComponent(tier1.name)}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold uppercase tracking-wider text-[#4A4943] hover:text-[#111111] transition-colors"
                >
                  Request formal quotation
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: Recommended / Dedicated */}
            <div className="rounded-3xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-7 sm:p-9 flex flex-col justify-between shadow-[8px_8px_0px_#F5D01E] relative">
              <div className="absolute -top-4 left-8 bg-[#F5D01E] text-[#111111] border-2 border-[#111111] text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full">
                {tier2.badge || "Most Popular & Recommended"}
              </div>

              <div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#F5D01E]">
                    Dedicated Enterprise Tier
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-black uppercase text-white tracking-tight">
                  {tier2.name}
                </h2>

                <p className="mt-2 text-xs sm:text-sm text-[#D4D2C7] leading-relaxed">
                  {tier2.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-[#F5D01E] tracking-tight">
                    {tier2.price}
                  </span>
                  <span className="text-xs font-bold uppercase text-[#A8A69E]">
                    / One-time
                  </span>
                </div>

                <div className="mt-2 text-xs font-bold text-[#F5D01E]">
                  Renewal: {tier2.renewalNote}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-white/15">
                  <div className="text-xs font-black uppercase tracking-wider text-[#F5D01E] mb-4">
                    Everything in Standard, plus:
                  </div>
                  <ul className="space-y-3 text-xs sm:text-sm text-[#F4F3EB]">
                    {tier2.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-snug">
                        <div className="w-5 h-5 rounded-md bg-[#F5D01E] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#111111]" strokeWidth={3} />
                        </div>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-white/15 space-y-3">
                <a
                  href={waUrl(tier2.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#F5D01E] bg-[#F5D01E] text-[#111111] py-4 px-6 text-sm font-black uppercase tracking-wider hover:bg-white hover:border-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order Dedicated Pro ({tier2.price})
                </a>
                <a
                  href={`/#contact?service=${encodeURIComponent(tier2.name)}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold uppercase tracking-wider text-[#F5D01E] hover:underline transition-colors"
                >
                  Request formal quotation &amp; invoice
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="container mx-auto px-4 max-w-5xl mt-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#111111]">
              Detailed Feature-by-Feature Comparison
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#4A4943]">
              Review every specification and deliverable side by side to pick the right package for your business.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#111111] bg-white overflow-hidden shadow-[6px_6px_0px_#111111]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#111111] bg-[#111111] text-[#F4F3EB]">
                    <th className="py-4 px-5 font-black uppercase tracking-wider">
                      Features &amp; Deliverables
                    </th>
                    <th className="py-4 px-5 font-black uppercase tracking-wider w-1/4">
                      {tier1.name} ({tier1.price})
                    </th>
                    <th className="py-4 px-5 font-black uppercase tracking-wider text-[#F5D01E] w-1/4">
                      {tier2.name} ({tier2.price})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]/15">
                  {comparisonRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#F4F3EB]/70"}
                    >
                      <td className="py-3.5 px-5 font-bold text-[#111111]">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-5 text-[#4A4943]">
                        {typeof row.tier1 === "boolean" ? (
                          row.tier1 ? (
                            <Check className="w-4 h-4 text-[#111111]" strokeWidth={3} />
                          ) : (
                            <span className="text-[#787770]">-</span>
                          )
                        ) : (
                          row.tier1
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-[#111111] font-bold">
                        {typeof row.tier2 === "boolean" ? (
                          row.tier2 ? (
                            <Check className="w-4 h-4 text-[#B45309]" strokeWidth={3} />
                          ) : (
                            <span className="text-[#787770]">-</span>
                          )
                        ) : (
                          row.tier2
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FAQs */}
        {faqs && faqs.length > 0 && (
          <div className="container mx-auto px-4 max-w-3xl mt-20">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111]">
                Frequently Asked Questions
              </h3>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="rounded-2xl border-2 border-[#111111] bg-white px-6 shadow-[4px_4px_0px_#111111]"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-black hover:no-underline py-4 text-[#111111]">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-[#4A4943] leading-relaxed pt-1 pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="container mx-auto px-4 max-w-4xl mt-20">
          <div className="rounded-3xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-8 md:p-12 text-center space-y-5 shadow-[8px_8px_0px_#F5D01E]">
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Need custom integrations or bespoke functionality?
            </h3>
            <p className="text-xs sm:text-base text-[#D4D2C7] max-w-xl mx-auto leading-relaxed">
              We also build multi-vendor marketplaces, API connectors, custom mobile apps, and enterprise portals. Talk directly with our lead engineer.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5D01E] text-[#111111] text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp Now
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-white hover:text-[#111111] transition-colors"
              >
                Request Custom Quotation
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton message={defaultWhatsappMessage} />
    </div>
  );
}
