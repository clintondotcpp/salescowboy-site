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
        // Merge live D1 posts with static fallback posts (D1 takes priority by slug)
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
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-semibold text-accent">
                  <Tag className="w-3.5 h-3.5" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.read_time}
                </span>
              </div>
              <h2 className="text-lg font-bold text-foreground leading-snug">
                <Link href={`/blog/${post.slug}/`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {new Date(post.published_at).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <Link
                href={`/blog/${post.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent transition-colors"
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
