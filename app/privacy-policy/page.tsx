import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Sales Cowboy Marketing Solutions",
  description: "Privacy policy for Sales Cowboy Marketing Solutions - how we protect your data and privacy.",
};

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>

            <div className="max-w-none space-y-8 text-base md:text-lg leading-relaxed text-[#4A4943]">
              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">1. Introduction</h2>
                <p>
                  Welcome to <strong className="text-[#111111]">Sales Cowboy Marketing Solutions</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your personal data and your right to privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website salescowboy.com.ng, including any other media form, media channel, mobile website, or mobile application related or connected thereto.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">2. Information We Collect</h2>
                <p>
                  We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our services, such as through our contact form. This information may include:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Name and contact data (Email address, Phone number)</li>
                  <li>Business information (Business name)</li>
                  <li>Location data (City, State)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Provide, operate, and maintain our website and services.</li>
                  <li>Improve, personalize, and expand our website.</li>
                  <li>Understand and analyze how you use our website.</li>
                  <li>Develop new products, services, features, and functionality.</li>
                  <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">4. Advertising and Analytics</h2>
                <p>
                  We use tools like the Facebook Pixel (Meta Pixel) and Conversions API (CAPI) to track user activity on our site. This helps us measure the effectiveness of our advertising campaigns and provide more relevant content to you. These tools collect information about your browser, device, and how you interact with our site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">5. Data Protection</h2>
                <p>
                  We prioritize the security of your data. We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-[#111111] mb-2">6. Contact Us</h2>
                <p>If you have any questions or concerns about this Privacy Policy, please contact us at:</p>
                <p className="font-bold text-[#111111] mt-2">
                  Email: hello@salescowboy.com.ng<br />
                  WhatsApp: +234 810 493 3232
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
