import type { Metadata } from "next";
import AiAgencyClient from "@/components/AiAgencyClient";

export const metadata: Metadata = {
  title: "Custom AI Automation & Enterprise AI Agents | Sales Cowboy AI",
  description:
    "Full-stack AI automation agency building production WhatsApp & Email AI agents, document/waybill audit engines, and pgvector Company Brain RAG portals for Nigerian and international businesses.",
  keywords:
    "AI automation agency Nigeria, custom AI agents Lagos, WhatsApp AI concierge Nigeria, enterprise RAG pgvector, document audit AI, Sales Cowboy AI engineering",
  alternates: {
    canonical: "/ai/",
  },
  openGraph: {
    title: "Custom AI Automation & Production AI Agents | Sales Cowboy",
    description:
      "Production AI systems engineered with Next.js, PostgreSQL + pgvector, RBAC, and WhatsApp Cloud API - not fragile Zapier glue.",
    url: "https://salescowboy.com.ng/ai/",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sales Cowboy AI Automation & Custom AI Engineering",
  provider: {
    "@type": "Organization",
    name: "Sales Cowboy Marketing Solutions",
    url: "https://salescowboy.com.ng",
  },
  areaServed: ["Nigeria", "United Kingdom", "United States", "Global"],
  description:
    "Production AI agents for WhatsApp & Email, automated document and waybill auditing, and secure pgvector RAG knowledge portals.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "NGN",
    lowPrice: "750000",
    highPrice: "5000000",
  },
};

export default function AiAgencyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <AiAgencyClient />
    </>
  );
}

