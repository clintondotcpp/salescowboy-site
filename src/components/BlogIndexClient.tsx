"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { INITIAL_BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { ArrowRight, Clock, Tag } from "lucide-react";

export default function BlogIndexClient() {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    let active = true;
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        if (!active || !data?.success || !Array.isArray(data.data) || data.data.length === 0) return;
        const bySlug = new Map<string, BlogPost>();
        for (const p of INITIAL_BLOG_POSTS) bySlug.set(p.slug, p);
        for (const p of data.data) bySlug.set(p.slug, p);
        const merged = Array.from(bySlug.values()).sort(
          (a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime()
        );
        setPosts(merged);
      })
      .catch(() => {
        // Keep static posts seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category || "Insights")))];
  const filtered =
    selectedCategory === "All"
      ? posts
      : posts.filter((p) => (p.category || "Insights") === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all border-2 border-[#111111] cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#111111] text-[#F5D01E] shadow-[3px_3px_0px_#F5D01E]"
                : "bg-white text-[#111111] hover:bg-[#F5D01E]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-3xl border-2 border-[#111111] bg-white p-6 md:p-7 shadow-[5px_5px_0px_#111111] hover:translate-y-[-2px] transition-all"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#111111] bg-[#F5D01E] px-2.5 py-0.5 text-[#111111] uppercase tracking-wider">
                  <Tag className="w-3 h-3" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#787770]">
                  <Clock className="w-3.5 h-3.5" />
                  {post.read_time}
                </span>
              </div>
              <h2 className="text-xl font-black text-[#111111] leading-snug tracking-tight">
                <Link href={`/blog/${post.slug}/`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-[#4A4943] leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-5 mt-6 border-t-2 border-[#111111]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#787770]">
                {new Date(post.published_at).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <Link
                href={`/blog/${post.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-[#111111] hover:text-[#B45309] transition-colors"
              >
                Read Guide
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
