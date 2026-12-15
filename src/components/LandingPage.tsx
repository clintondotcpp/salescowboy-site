import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";

export type Plan = {
  name: string;
  price: string;
  note?: string;
  features: string[];
  featured?: boolean;
  whatsapp: string;
};

export type LandingProps = {
  title: React.ReactNode;
  subtitle: string;
  features: { title: string; text: string }[];
  featuresHeading?: string;
  plans: Plan[];
  plansNote?: string;
  steps?: { title: string; text: string }[];
  whatsappNumber?: string;
  whatsappMessage: string;
};

const waLink = (num: string, msg: string) =>
  `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

export default function LandingPage({
  title,
  subtitle,
  features,
  featuresHeading = "What you get",
  plans,
  plansNote,
  steps = [
    { title: "Scope", text: "Tell us your revenue goal and current bottleneck." },
    { title: "Build", text: "We engineer, integrate, and test fast in focused sprints." },
    { title: "Launch", text: "You go live, own your stack, and scale with clarity." },
  ],
  whatsappNumber = "2348104933232",
  whatsappMessage,
}: LandingProps) {
  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] antialiased selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] mb-6">
              Sales Cowboy Marketing Solutions
            </div>
            <div className="max-w-4xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[1.03] text-[#111111]">
                {title}
              </h1>
              <p className="mt-6 text-lg md:text-xl text-[#4A4943] max-w-2xl leading-relaxed font-medium">
                {subtitle}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#plans"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] px-8 py-4 text-sm font-black uppercase tracking-wider shadow-[4px_4px_0px_#F5D01E] transition-all hover:translate-y-[-2px] hover:bg-[#F5D01E] hover:text-[#111111]"
                >
                  See Naira Pricing
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={waLink(whatsappNumber, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-white px-8 py-4 text-sm font-black uppercase tracking-wider text-[#111111] shadow-[4px_4px_0px_#111111] transition-all hover:translate-y-[-2px] hover:bg-[#F5D01E]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 md:py-28 bg-white border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="mb-12">
              <span className="inline-block text-xs font-black uppercase tracking-widest text-[#B45309] mb-2">
                Core Deliverables
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111111]">
                {featuresHeading}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, idx) => (
                <div
                  key={f.title}
                  className="rounded-3xl border-2 border-[#111111] bg-[#F4F3EB] p-7 md:p-8 shadow-[5px_5px_0px_#111111] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#F5D01E] text-[#111111]">
                        <Check className="w-5 h-5" strokeWidth={3} />
                      </span>
                      <span className="text-xs font-black uppercase tracking-widest text-[#787770]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-[#111111] tracking-tight">
                      {f.title}
                    </h3>
                    <p className="mt-2.5 text-sm md:text-base text-[#4A4943] leading-relaxed">
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="py-20 md:py-28 bg-[#F4F3EB] border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="max-w-2xl mb-14">
              <span className="inline-block rounded-full border-2 border-[#111111] bg-[#F5D01E] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#111111] mb-4">
                Transparent Packages
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111111]">
                Clear Scope. Straight Pricing.
              </h2>
              <p className="mt-3 text-base md:text-lg text-[#4A4943]">
                Pick the tier that fits your stage, or message us directly for a tailored Naira proposal.
              </p>
            </div>

            <div
              className={`grid gap-8 items-stretch ${
                plans.length === 3
                  ? "lg:grid-cols-3"
                  : plans.length === 2
                  ? "md:grid-cols-2 max-w-4xl"
                  : "max-w-xl"
              }`}
            >
              {plans.map((p) => (
                <div
                  key={p.name}
                  className={`rounded-3xl border-2 border-[#111111] p-7 md:p-9 flex flex-col justify-between transition-all ${
                    p.featured
                      ? "bg-[#111111] text-[#F4F3EB] shadow-[8px_8px_0px_#F5D01E] relative"
                      : "bg-white text-[#111111] shadow-[6px_6px_0px_#111111]"
                  }`}
                >
                  <div>
                    {p.featured && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider mb-4">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                      {p.name}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className={`text-4xl md:text-5xl font-black tracking-tight ${
                          p.featured ? "text-[#F5D01E]" : "text-[#111111]"
                        }`}
                      >
                        {p.price}
                      </span>
                    </div>
                    {p.note && (
                      <p
                        className={`mt-2 text-xs md:text-sm font-semibold ${
                          p.featured ? "text-[#D4D2C7]" : "text-[#4A4943]"
                        }`}
                      >
                        {p.note}
                      </p>
                    )}

                    <div
                      className={`my-6 border-t-2 ${
                        p.featured ? "border-white/15" : "border-[#111111]/15"
                      }`}
                    />

                    <div
                      className={`text-xs font-black uppercase tracking-wider mb-4 ${
                        p.featured ? "text-[#F5D01E]" : "text-[#787770]"
                      }`}
                    >
                      What&apos;s included:
                    </div>

                    <ul className="space-y-3 flex-1 text-sm md:text-base">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 leading-snug">
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border border-[#111111] ${
                              p.featured
                                ? "bg-[#F5D01E] text-[#111111]"
                                : "bg-[#F5D01E] text-[#111111]"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </div>
                          <span className={p.featured ? "text-[#F4F3EB]" : "text-[#111111]"}>
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-8 pt-6 border-t-2 ${
                      p.featured ? "border-white/15" : "border-[#111111]/15"
                    }`}
                  >
                    <a
                      href={waLink(whatsappNumber, p.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group w-full inline-flex items-center justify-center gap-2 rounded-full border-2 py-3.5 px-5 text-sm font-black uppercase tracking-wider transition-all ${
                        p.featured
                          ? "bg-[#F5D01E] border-[#F5D01E] text-[#111111] hover:bg-white hover:border-white"
                          : "bg-[#111111] border-[#111111] text-[#F4F3EB] hover:bg-[#F5D01E] hover:text-[#111111]"
                      }`}
                    >
                      <span>Choose {p.name}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            {plansNote && (
              <p className="mt-10 text-sm md:text-base font-medium text-[#4A4943] max-w-3xl">
                {plansNote}
              </p>
            )}
          </div>
        </section>

        {/* Steps */}
        <section className="py-20 md:py-28 bg-[#111111] text-[#F4F3EB] border-b-2 border-[#111111]">
          <div className="container mx-auto px-4 max-w-6xl">
            <span className="inline-block text-xs font-black uppercase tracking-widest text-[#F5D01E] mb-3">
              Execution Process
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              How We Ship
            </h2>
            <div className="mt-12 grid md:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="rounded-3xl border-2 border-white/20 bg-[#1A1A1A] p-8"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5D01E] text-[#111111] text-sm font-black">
                    0{i + 1}
                  </div>
                  <h3 className="mt-5 text-2xl font-black uppercase tracking-tight text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-base text-[#D4D2C7] leading-relaxed">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton message={whatsappMessage} />
    </div>
  );
}
