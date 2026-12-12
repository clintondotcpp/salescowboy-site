"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { INITIAL_BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { Plus, Edit2, Trash2, ExternalLink, Sparkles, CheckCircle2, FileText, X } from "lucide-react";

const EMPTY_FORM: Partial<BlogPost> = {
  title: "",
  slug: "",
  category: "Digital Marketing",
  read_time: "5 min read",
  status: "published",
  excerpt: "",
  content: "",
  meta_title: "",
  meta_description: "",
  keywords: "",
  tags: "",
  author: "Sales Cowboy Editorial Team",
};

export default function AdminBlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);
  const { toast } = useToast();

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const token = getAuthToken();
    if (!token) return;

    try {
      const res = await fetch("/api/blog?all=true", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPosts(data.data || []);
      } else {
        toast({ title: "Error", description: data.error || "Failed to load blog posts", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Failed to load blog posts", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost?.title || !editingPost?.content) {
      toast({ title: "Missing fields", description: "Title and content are required.", variant: "destructive" });
      return;
    }

    const token = getAuthToken();
    if (!token) return;
    setSaving(true);

    try {
      const isEdit = Boolean(editingPost.id);
      const res = await fetch("/api/blog", {
        method: isEdit ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingPost),
      });
      const data = await res.json();
      if (data.success) {
        toast({
          title: isEdit ? "Post updated" : "Post created",
          description: `"${editingPost.title}" saved successfully.`,
        });
        setEditingPost(null);
        fetchPosts();
      } else {
        toast({ title: "Error", description: data.error || "Save failed", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Network error saving post", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!post.id) return;
    if (!confirm(`Delete "${post.title}" permanently?`)) return;

    const token = getAuthToken();
    if (!token) return;

    try {
      const res = await fetch(`/api/blog?id=${post.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Deleted", description: "Blog post removed." });
        fetchPosts();
      } else {
        toast({ title: "Error", description: data.error || "Delete failed", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Failed to delete post", variant: "destructive" });
    }
  };

  const handleToggleStatus = async (post: BlogPost) => {
    if (!post.id) return;
    const token = getAuthToken();
    if (!token) return;
    const nextStatus = post.status === "published" ? "draft" : "published";

    try {
      const res = await fetch("/api/blog", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: post.id, status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Status updated", description: `Post is now ${nextStatus}.` });
        fetchPosts();
      }
    } catch {
      toast({ title: "Error", description: "Failed to toggle status", variant: "destructive" });
    }
  };

  const handleSeedInitialPosts = async () => {
    const token = getAuthToken();
    if (!token) return;
    setSeeding(true);
    let created = 0;

    try {
      const existingSlugs = new Set(posts.map((p) => p.slug));
      for (const post of INITIAL_BLOG_POSTS) {
        if (existingSlugs.has(post.slug)) continue;
        const res = await fetch("/api/blog", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(post),
        });
        const data = await res.json();
        if (data.success) created++;
      }
      toast({
        title: "SEO Articles Synced",
        description: created > 0 ? `Imported ${created} starter SEO articles into D1.` : "All starter SEO articles are already in D1.",
      });
      fetchPosts();
    } catch {
      toast({ title: "Error", description: "Failed to seed articles", variant: "destructive" });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">SEO Blog Manager</h2>
          <p className="text-sm text-muted-foreground">
            Publish articles directly to Cloudflare D1. Published posts automatically appear on{" "}
            <Link href="/blog/" target="_blank" className="underline text-primary">
              /blog/
            </Link>{" "}
            and{" "}
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="underline text-primary">
              /sitemap.xml
            </a>
            .
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleSeedInitialPosts} disabled={seeding}>
            <Sparkles className="w-4 h-4 mr-1.5" />
            {seeding ? "Syncing..." : "Sync Starter SEO Articles"}
          </Button>
          <Button onClick={() => setEditingPost({ ...EMPTY_FORM })}>
            <Plus className="w-4 h-4 mr-1.5" />
            New Blog Post
          </Button>
        </div>
      </div>

      {/* Editor Modal / Card */}
      {editingPost && (
        <Card className="border-2 border-primary/40 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>{editingPost.id ? "Edit Blog Post" : "Create New SEO Blog Post"}</CardTitle>
              <CardDescription>Supports Markdown headings (##, ###), bullet lists (-), bold (**text**), and links ([text](/url)).</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setEditingPost(null)}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={editingPost.title || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                    placeholder="e.g., Cost of Building an E-Commerce Website in Lagos"
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">URL Slug (auto-generated if blank)</label>
                  <input
                    type="text"
                    value={editingPost.slug || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                    placeholder="cost-of-ecommerce-website-lagos"
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Category</label>
                  <select
                    value={editingPost.category || "Digital Marketing"}
                    onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile Apps">Mobile Apps</option>
                    <option value="SEO & Growth">SEO & Growth</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Hospitality & Shortlets">Hospitality & Shortlets</option>
                    <option value="Real Estate & PropTech">Real Estate & PropTech</option>
                    <option value="Business Compliance">Business Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Read Time</label>
                  <input
                    type="text"
                    value={editingPost.read_time || "5 min read"}
                    onChange={(e) => setEditingPost({ ...editingPost, read_time: e.target.value })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Status</label>
                  <select
                    value={editingPost.status || "published"}
                    onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value as "published" | "draft" })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="published">Published (Live & Indexed)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-muted-foreground">Short Excerpt</label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="2-sentence summary shown on blog cards and Google search snippets..."
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-muted-foreground">Article Content (Markdown) *</label>
                <textarea
                  rows={12}
                  required
                  value={editingPost.content || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  placeholder={"## Introduction\nWrite your SEO-rich Nigerian market guide here...\n\n### Key Takeaways\n- Point 1\n- Point 2"}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-border">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">SEO Meta Title</label>
                  <input
                    type="text"
                    value={editingPost.meta_title || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, meta_title: e.target.value })}
                    placeholder="Defaults to article title"
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">SEO Meta Description</label>
                  <input
                    type="text"
                    value={editingPost.meta_description || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, meta_description: e.target.value })}
                    placeholder="150-160 characters for Google snippet"
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Target Keywords</label>
                  <input
                    type="text"
                    value={editingPost.keywords || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, keywords: e.target.value })}
                    placeholder="web design lagos, seo nigeria"
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setEditingPost(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : editingPost.id ? "Update Post" : "Publish Post"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Posts Table/List */}
      <Card>
        <CardHeader>
          <CardTitle>Published &amp; Draft Articles ({posts.length})</CardTitle>
          <CardDescription>Manage all SEO blog posts stored in Cloudflare D1.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-10 text-center text-muted-foreground text-sm">Loading blog posts...</div>
          ) : posts.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <FileText className="w-10 h-10 mx-auto text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">No posts in D1 yet. Click &quot;Sync Starter SEO Articles&quot; to import all 5 Nigerian SEO articles.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id || post.slug}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-lg border border-border bg-card hover:bg-secondary/30 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          post.status === "published"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {post.status === "published" ? "Published" : "Draft"}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">{post.category}</span>
                      <span className="text-xs text-muted-foreground">&bull; {post.read_time}</span>
                    </div>
                    <h3 className="font-semibold text-foreground">{post.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">/blog/{post.slug}/</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {post.status === "published" && (
                      <Button asChild size="sm" variant="outline">
                        <a href={`/blog/${post.slug}/`} target="_blank" rel="noreferrer">
                          <ExternalLink className="w-3.5 h-3.5 mr-1" />
                          View
                        </a>
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => handleToggleStatus(post)}>
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      {post.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setEditingPost({ ...post })}>
                      <Edit2 className="w-3.5 h-3.5 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(post)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
