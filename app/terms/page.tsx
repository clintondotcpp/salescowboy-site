import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Sales Cowboy Marketing Solutions",
  description: "Terms and conditions for using Sales Cowboy Marketing Solutions services and website.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="rounded-3xl border-2 border-[#111111] bg-white p-7 md:p-12 shadow-[6px_6px_0px_#111111]">
            <span className="inline-block rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1 text-xs font-black uppercase tracking-wider mb-5">
              Legal
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-10 text-[#111111]">
              Terms of Service
            </h1>

            <div className="max-w-none space-y-8 text-base md:text-lg leading-relaxed text-[#4A4943]">
              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">2. Services</h2>
                <p>
                  <strong className="text-[#111111]">Sales Cowboy Marketing Solutions</strong> provides digital marketing, web and mobile software development, WhatsApp AI automation, and SEO services. All services are provided &quot;as is&quot; and are subject to availability.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">3. User Conduct</h2>
                <p>
                  Users agree to use the website for lawful purposes only and in a manner that does not infringe the rights of, or restrict or inhibit the use and enjoyment of this site by any third party.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">4. Intellectual Property</h2>
                <p>
                  All content on this website, including text, graphics, logos, and images, is the property of Sales Cowboy Marketing Solutions and is protected by international copyright laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">5. Limitation of Liability</h2>
                <p>
                  Sales Cowboy Marketing Solutions will not be liable for any damages that arise from the use of, or inability to use, the materials on this site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">6. Governing Law</h2>
                <p>
                  These terms and conditions are governed by and construed in accordance with the laws of the Federal Republic of Nigeria.
                </p>
              </section>

              <section className="pt-8 border-t-2 border-[#111111]/15 mt-8 text-sm font-semibold text-[#787770]">
                <p>Last Updated: December 2026</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
