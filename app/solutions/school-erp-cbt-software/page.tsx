import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "School Management ERP, Mobile App & CBT Software in Nigeria",
  description:
    "Custom school management software, K-12 termly report cards, University CGPA/transcript engines, automated virtual bank accounts, LMS, and CBT platforms for Nigerian schools.",
  keywords:
    "school management software Nigeria, school portal developer Lagos, CBT exam software Nigeria, university ERP Nigeria, school mobile app Nigeria",
  alternates: {
    canonical: "/solutions/school-erp-cbt-software/",
  },
};

export default function SchoolErpCbtSoftwarePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "School Management ERP, Mobile App & CBT Software in Nigeria",
    provider: { "@type": "Organization", name: "Sales Cowboy Marketing Solutions", url: "https://salescowboy.com.ng" },
    areaServed: { "@type": "Country", name: "Nigeria" },
    serviceType: "EdTech & School Management Software Development",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            School ERP, Mobile Apps &amp; CBT Platforms for <span className="text-accent">Nigerian Institutions.</span>
          </>
        }
        subtitle="Own your school's branded Android & iOS mobile app, automate termly report cards or university CGPA transcripts, reconcile tuition via virtual bank accounts, and run timed CBT exams."
        features={[
          { title: "Branded School Mobile App", text: "Your institution's own Android & iOS app for parents, students, and teachers with free push alerts." },
          { title: "K-12 & University Engines", text: "Supports CA + Exam termly report cards (Nursery-Secondary) and 5-point semester CGPA (Tertiary)." },
          { title: "Automated Virtual Accounts", text: "Unique dedicated bank account per student for instant fee reconciliation — zero bank teller queues." },
          { title: "Paperless Admissions Desk", text: "Prospective parents apply online, upload credentials, pay form fees, and receive digital letters." },
          { title: "Digital Curriculum LMS", text: "Deliver HD video lectures, downloadable PDF notes, and mobile homework submissions." },
          { title: "Anti-Cheat CBT Exam Engine", text: "Timed objective tests with question shuffling and instant score syncing into student CA sheets." },
        ]}
        plans={[
          {
            name: "Tier 1: Institutional Mobile App",
            price: "₦700,000",
            note: "3 to 4 weeks delivery",
            features: [
              "Branded Android & iOS mobile app",
              "Digital admissions & curriculum directory",
              "Paystack / Moniepoint tuition checkout",
              "Web Admin desk & free push broadcasts",
            ],
            whatsapp: "Hi Sales Cowboy! I want Tier 1 School Institutional Mobile App (₦700k).",
          },
          {
            name: "Tier 2: Unified Academic & Bursary ERP",
            price: "₦1,350,000",
            note: "5 to 6 weeks delivery",
            featured: true,
            features: [
              "Everything in Tier 1 included",
              "K-12 Report Cards & University CGPA engine",
              "Automated virtual accounts & defaulter ledger",
              "Teacher, Bursar & Super-Admin portals",
            ],
            whatsapp: "Hi Sales Cowboy! I want Tier 2 Unified Academic & Bursary ERP (₦1.35M).",
          },
          {
            name: "Tier 3: Enterprise LMS & CBT Suite",
            price: "₦2,200,000",
            note: "8 to 9 weeks delivery",
            features: [
              "Everything in Tier 1 & Tier 2 included",
              "Video/PDF Digital Curriculum LMS",
              "Timed CBT Exam engine with auto-grading",
              "Cross-campus analytics & staff training",
            ],
            whatsapp: "Hi Sales Cowboy! I want Tier 3 Enterprise School ERP, LMS & CBT (₦2.2M).",
          },
        ]}
        steps={[
          { title: "Curriculum Audit", text: "We map your class tiers, grading formulas, fee schedules, and campus branches." },
          { title: "Build & Import", text: "We engineer your branded app/ERP and migrate student & fee records cleanly." },
          { title: "Train & Launch", text: "Hands-on training for teachers, bursars, and registrars before term kickoff." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I want to build a School ERP, Mobile App, or CBT system."
      />
    </>
  );
}
