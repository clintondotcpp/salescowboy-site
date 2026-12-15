"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, MessageCircle, Clock, CheckCircle2, Shield } from "lucide-react";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

const coreRequirements = [
  "Web & Mobile App Development",
  "E-Commerce / Direct Booking Store",
  "WhatsApp AI & CRM Automation",
  "SEO & Google Business Profile",
  "Meta & Google Paid Ads",
];

const budgetRanges = [
  "Under ₦250,000",
  "₦250,000 - ₦750,000",
  "₦750,000 - ₦2,500,000",
  "₦2,500,000+",
];

const inputClass =
  "w-full rounded-xl border-2 border-[#111111]/25 bg-[#F4F3EB] px-4 py-3 text-sm text-[#111111] placeholder:text-[#787770] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors";

async function hashSHA256(value: string) {
  if (!value || typeof window === "undefined" || !window.crypto?.subtle) return "";
  const data = new TextEncoder().encode(value.trim().toLowerCase());
  const hash = await window.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const empty = {
  name: "",
  email: "",
  phone: "",
  business: "",
  budget: "",
  message: "",
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState(empty);
  const [service, setService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const detailedMessage = [
        service ? `[CORE PILLAR]: ${service}` : "",
        formData.business ? `[BUSINESS / INDUSTRY]: ${formData.business}` : "",
        formData.budget ? `[BUDGET RANGE]: ${formData.budget}` : "",
        `[MESSAGE]:\n${formData.message}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          business: formData.business,
          city: "",
          state: "",
          message: detailedMessage,
        }),
      });

      const isJson = response.headers.get("content-type")?.includes("application/json");
      if (!isJson) throw new Error(`Server returned ${response.status}`);
      const data = await response.json();

      if (response.ok && data.success) {
        const eventId = crypto.randomUUID();
        window.fbq?.("track", "Lead", { currency: "NGN", value: 0 }, { eventID: eventId });

        const userData: Record<string, string> = { country: await hashSHA256("ng") };
        if (formData.email) userData.em = await hashSHA256(formData.email);
        const phone = formData.phone.replace(/\D/g, "");
        if (phone) userData.ph = await hashSHA256(phone);

        fetch("/api/meta-capi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventName: "Lead",
            eventId,
            url: window.location.href,
            userData,
            customData: { currency: "NGN", value: 0 },
          }),
        }).catch(() => {});

        toast({
          title: "Proposal request received",
          description: "We'll review your scope and reply within 24 hours.",
        });
        setFormData(empty);
        setService("");
      } else {
        throw new Error(data.error);
      }
    } catch {
      toast({
        title: "Couldn't send request",
        description: "Please tap the WhatsApp button to chat with us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#F4F3EB] border-t border-[#111111]/10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="rounded-3xl border-2 border-[#111111] bg-white shadow-[7px_7px_0px_#111111] overflow-hidden grid lg:grid-cols-12">
          {/* Left Dark Editorial Panel */}
          <div className="lg:col-span-5 bg-[#111111] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F5D01E] text-[#111111] text-[10px] font-black uppercase tracking-widest">
                Start a Project
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-[1.08]">
                TELL US WHAT YOU WANT TO <span className="text-[#F5D01E]">BUILD.</span>
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Share your goals and timeline. Our lead engineer &amp; strategist will send back a clear, fixed-price Naira proposal within 24 hours.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-6 text-xs sm:text-sm text-white/80">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F5D01E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">24-Hour Turnaround:</strong> Direct response from the person building your project.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#F5D01E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Transparent Milestones:</strong> Fixed scope, clear timeline, zero hidden costs.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-[#F5D01E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">100% Ownership:</strong> Your code, domain, and data belong exclusively to you.
                </span>
              </div>
            </div>

            <div>
              <a
                href="https://wa.me/2348104933232?text=Hello%20Sales%20Cowboy!%20I%20want%20to%20discuss%20a%20project%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#F5D01E] text-[#111111] text-xs font-black uppercase tracking-wider hover:bg-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Or Chat Directly on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Primary Requirement Pills */}
              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-2.5">
                  What Do You Need?
                </label>
                <div className="flex flex-wrap gap-2">
                  {coreRequirements.map((req) => (
                    <button
                      key={req}
                      type="button"
                      onClick={() => setService(req)}
                      className={`px-3.5 py-2 rounded-full border-[1.5px] text-xs font-bold transition-all ${
                        service === req
                          ? "border-[#111111] bg-[#F5D01E] text-[#111111] shadow-[2px_2px_0px_#111111]"
                          : "border-[#111111]/25 bg-[#F4F3EB] text-[#4A4943] hover:border-[#111111] hover:text-[#111111]"
                      }`}
                    >
                      {req}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Chinedu Okafor"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                    WhatsApp / Phone *
                  </label>
                  <input
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g., 0803 123 4567"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                    Business / Brand Name
                  </label>
                  <input
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    placeholder="e.g., Big Deals Homes"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                  Estimated Budget
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select budget range...</option>
                  {budgetRanges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#111111] block mb-1.5">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly describe what you want to launch, your target city/market, and desired timeline..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F5D01E] text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] hover:shadow-[3px_3px_0px_#111111] transition-all disabled:opacity-60"
              >
                {isSubmitting ? "Sending Request..." : "Request Fixed Proposal"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
