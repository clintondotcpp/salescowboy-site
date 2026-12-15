import type { Metadata } from "next";
import Header from "@/components/Header";
import SupafastHome from "@/components/SupafastHome";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] antialiased selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />
      <main>
        <SupafastHome />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton message="Hello Sales Cowboy! I want to discuss a project for my business." />
    </div>
  );
}
