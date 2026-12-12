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
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent">
              Sales Cowboy Insights
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
              Digital Growth, Software &amp; Pricing Guides for{" "}
              <span className="text-accent">Nigerian Businesses</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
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
