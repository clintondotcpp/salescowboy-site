import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BlogIndexClient from "@/components/BlogIndexClient";

export const metadata: Metadata = {
  title: "Blog & Nigerian Digital Growth Guides",
  description:
    "Practical Nigerian business guides on website costs, mobile app development pricing, SEO strategies, social media management packages, CAC registration, and hospitality direct bookings.",
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] flex flex-col selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mb-14 space-y-5">
            <span className="inline-flex items-center rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111]">
              Sales Cowboy Insights
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase text-[#111111] tracking-tight leading-[1.04]">
              Digital Growth, Software &amp; Pricing Guides for{" "}
              <span className="inline-block bg-[#F5D01E] px-2.5 py-0.5 border-2 border-[#111111] rounded-xl">
                Nigerian Businesses
              </span>
            </h1>
            <p className="text-base md:text-lg text-[#4A4943] leading-relaxed font-medium">
              Transparent Naira pricing breakdowns, SEO playbooks, and software engineering strategies built specifically for founders in Lagos, Abuja, Port Harcourt, and Owerri.
            </p>
          </div>

          <BlogIndexClient />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
