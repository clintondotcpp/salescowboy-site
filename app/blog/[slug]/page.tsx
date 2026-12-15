import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { INITIAL_BLOG_POSTS } from "@/data/blog-posts";
import { ArrowLeft, Clock, Tag, MessageCircle } from "lucide-react";

export function generateStaticParams() {
  return INITIAL_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    keywords: post.keywords || post.tags,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      type: "article",
      url: `https://salescowboy.com.ng/blog/${post.slug}/`,
    },
  };
}

function renderMarkdownBlocks(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-bold text-[#111111]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        return (
          <Link
            key={idx}
            href={linkMatch[2]}
            className="text-[#B45309] underline decoration-2 hover:text-[#111111] font-bold"
          >
            {linkMatch[1]}
          </Link>
        );
      }
      return part;
    });
  };

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key} className="list-disc pl-6 my-4 space-y-2 text-[#4A4943] leading-relaxed">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`list-${index}`);
      return;
    }
    if (line.startsWith("### ")) {
      flushList(`list-${index}`);
      elements.push(
        <h3 key={`h3-${index}`} className="text-xl font-black text-[#111111] mt-7 mb-2">
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      flushList(`list-${index}`);
      elements.push(
        <h2 key={`h2-${index}`} className="text-2xl font-black text-[#111111] mt-9 mb-3 tracking-tight">
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2));
    } else if (/^\d+\.\s/.test(line)) {
      listItems.push(line.replace(/^\d+\.\s/, ""));
    } else {
      flushList(`list-${index}`);
      elements.push(
        <p key={`p-${index}`} className="text-base text-[#4A4943] leading-relaxed mb-4">
          {renderInline(line)}
        </p>
      );
    }
  });

  flushList("list-end");
  return elements;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const canonical = `https://salescowboy.com.ng/blog/${post.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.meta_description || post.excerpt,
    author: {
      "@type": "Organization",
      name: post.author || "Sales Cowboy Marketing Solutions",
    },
    publisher: {
      "@type": "Organization",
      name: "Sales Cowboy Marketing Solutions",
      logo: {
        "@type": "ImageObject",
        url: "https://salescowboy.com.ng/assets/salescowboy-logo.png",
      },
    },
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    mainEntityOfPage: canonical,
  };

  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] flex flex-col selection:bg-[#F5D01E] selection:text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Header />
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] hover:bg-[#F5D01E] transition-colors mb-7"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Guides
          </Link>

          <article className="rounded-3xl border-2 border-[#111111] bg-white p-6 md:p-11 shadow-[6px_6px_0px_#111111]">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#787770] mb-5">
              <span className="inline-flex items-center gap-1 font-black uppercase tracking-wider text-[#111111] bg-[#F5D01E] border border-[#111111] px-3 py-1 rounded-full">
                <Tag className="w-3.5 h-3.5" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.read_time}
              </span>
              <span>
                Published{" "}
                {new Date(post.published_at).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#111111] leading-[1.08] tracking-tight mb-5">
              {post.title}
            </h1>
            <p className="text-base md:text-lg text-[#4A4943] leading-relaxed pb-7 mb-7 border-b-2 border-[#111111]/15 font-medium">
              {post.excerpt}
            </p>

            <div className="prose-content">{renderMarkdownBlocks(post.content)}</div>

            {/* Conversion CTA */}
            <div className="mt-12 rounded-3xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-7 md:p-9 text-center space-y-4 shadow-[6px_6px_0px_#F5D01E]">
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                Need Expert Execution for Your Nigerian Business?
              </h2>
              <p className="text-sm md:text-base text-[#D4D2C7] max-w-xl mx-auto">
                Talk directly with Sales Cowboy Marketing Solutions for a transparent Naira proposal covering Web &amp; Mobile Apps, WhatsApp AI Automation, SEO, or Paid Ads.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/2348104933232?text=${encodeURIComponent(
                    `Hi Sales Cowboy! I just read "${post.title}" and would like a proposal.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] px-6 py-3 text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 text-white px-6 py-3 text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-white hover:text-[#111111] transition-colors"
                >
                  Request a Proposal
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
