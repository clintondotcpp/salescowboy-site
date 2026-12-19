"use client";

import { useState, useEffect, useCallback } from "react";
import { getAuthToken } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  CheckCircle2,
  Edit3,
  FileText,
  PlusCircle,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Upload,
} from "lucide-react";

interface AdminEbook {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price_ngn: number;
  original_price_ngn: number;
  cover_url: string;
  file_r2_key: string;
  file_name: string;
  category: string;
  pages_count: number;
  featured: number;
  status: string;
  downloads_count: number;
  highlights?: string;
  who_is_it_for?: string;
}

interface EbookOrder {
  id: number;
  reference: string;
  ebook_title: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  amount_ngn: number;
  status: string;
  download_count: number;
  paid_at: string | null;
  created_at: string;
}

export default function AdminEbookManager() {
  const { toast } = useToast();
  const [ebooks, setEbooks] = useState<AdminEbook[]>([]);
  const [orders, setOrders] = useState<EbookOrder[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [paidCount, setPaidCount] = useState(0);
  const [paystackConfigured, setPaystackConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form state
  const [editId, setEditId] = useState<number>(0);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [priceNgn, setPriceNgn] = useState("7500");
  const [originalPriceNgn, setOriginalPriceNgn] = useState("15000");
  const [category, setCategory] = useState("AI & Automation");
  const [pagesCount, setPagesCount] = useState("50");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState("published");
  const [existingCoverUrl, setExistingCoverUrl] = useState("");
  const [existingFileKey, setExistingFileKey] = useState("");
  const [existingFileName, setExistingFileName] = useState("");
  const [highlights, setHighlights] = useState("");
  const [whoIsItFor, setWhoIsItFor] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const loadAll = useCallback(async () => {
    const token = getAuthToken();
    if (!token) return;
    try {
      const [booksRes, ordersRes] = await Promise.all([
        fetch("/api/ebooks?all=1", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/ebooks/orders", { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const bData = await booksRes.json();
      const oData = await ordersRes.json();
      if (bData.success) {
        setEbooks(bData.ebooks || []);
        setPaystackConfigured(Boolean(bData.paystackConfigured));
      }
      if (oData.success) {
        setOrders(oData.orders || []);
        setTotalRevenue(oData.summary?.totalRevenueNgn || 0);
        setPaidCount(oData.summary?.paidOrdersCount || 0);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const resetForm = () => {
    setEditId(0);
    setTitle("");
    setSubtitle("");
    setDescription("");
    setPriceNgn("7500");
    setOriginalPriceNgn("15000");
    setCategory("AI & Automation");
    setPagesCount("50");
    setFeatured(false);
    setStatus("published");
    setExistingCoverUrl("");
    setExistingFileKey("");
    setExistingFileName("");
    setHighlights("");
    setWhoIsItFor("");
    setPdfFile(null);
    setCoverFile(null);
  };

  const startEdit = (book: AdminEbook) => {
    setEditId(book.id);
    setTitle(book.title);
    setSubtitle(book.subtitle || "");
    setDescription(book.description);
    setPriceNgn(String(book.price_ngn));
    setOriginalPriceNgn(String(book.original_price_ngn || 0));
    setCategory(book.category || "Digital Growth");
    setPagesCount(String(book.pages_count || 0));
    setFeatured(book.featured === 1);
    setStatus(book.status || "published");
    setExistingCoverUrl(book.cover_url || "");
    setExistingFileKey(book.file_r2_key || "");
    setExistingFileName(book.file_name || "");
    setHighlights(book.highlights || "");
    setWhoIsItFor(book.who_is_it_for || "");
    setPdfFile(null);
    setCoverFile(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getAuthToken();
    if (!token) return;
    setSaving(true);
    try {
      const form = new FormData();
      if (editId) form.append("id", String(editId));
      form.append("title", title);
      form.append("subtitle", subtitle);
      form.append("description", description);
      form.append("price_ngn", priceNgn);
      form.append("original_price_ngn", originalPriceNgn);
      form.append("category", category);
      form.append("pages_count", pagesCount);
      form.append("featured", featured ? "1" : "0");
      form.append("status", status);
      form.append("existing_cover_url", existingCoverUrl);
      form.append("existing_file_r2_key", existingFileKey);
      form.append("existing_file_name", existingFileName);
      form.append("highlights", highlights);
      form.append("who_is_it_for", whoIsItFor);
      if (pdfFile) form.append("pdf_file", pdfFile);
      if (coverFile) form.append("cover_file", coverFile);

      const res = await fetch("/api/ebooks", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const data = await res.json();
      if (data.success) {
        toast({
          title: editId ? "Ebook Updated" : "Ebook Published",
          description: "Your storefront at /shop/ is live immediately.",
        });
        resetForm();
        loadAll();
      } else {
        toast({
          title: "Error",
          description: data.error || "Could not save ebook",
          variant: "destructive",
        });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this ebook from your shop?")) return;
    const token = getAuthToken();
    if (!token) return;
    await fetch(`/api/ebooks?id=${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAll();
  };

  return (
    <div className="space-y-6">
      {/* Top Revenue & Paystack Status Strip */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-5 shadow-[4px_4px_0px_#F5D01E]">
          <div className="text-xs font-black uppercase text-[#F5D01E]">Total Ebook Revenue</div>
          <div className="text-3xl font-black mt-1">₦{totalRevenue.toLocaleString()}</div>
          <div className="text-xs text-[#A8A69E] mt-1">{paidCount} verified Paystack sales</div>
        </div>
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111]">
          <div className="text-xs font-black uppercase text-muted-foreground">Live Catalog</div>
          <div className="text-3xl font-black mt-1">{ebooks.length} Ebooks</div>
          <a
            href="/shop/"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-[#B45309] underline mt-1 inline-block"
          >
            Open Live Shop (/shop/)
          </a>
        </div>
        <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111] flex flex-col justify-between">
          <div>
            <div className="text-xs font-black uppercase text-muted-foreground">Paystack Gateway</div>
            <div className="flex items-center gap-2 mt-2 font-black text-sm">
              <CheckCircle2
                className={`w-5 h-5 ${paystackConfigured ? "text-green-600" : "text-amber-600"}`}
              />
              <span>{paystackConfigured ? "Live Keys Active" : "Check Cloudflare Env"}</span>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={loadAll} className="self-start mt-2">
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Add / Edit Ebook Form + Catalog */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-2xl border-2 border-[#111111] bg-white p-6 shadow-[4px_4px_0px_#111111] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black uppercase flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-[#B45309]" />
              {editId ? "Edit Ebook" : "Upload New Ebook"}
            </h3>
            {editId > 0 && (
              <Button type="button" size="sm" variant="outline" onClick={resetForm}>
                Cancel Edit
              </Button>
            )}
          </div>

          <div>
            <label className="text-xs font-black uppercase block mb-1">Ebook Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase block mb-1">Subtitle</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase block mb-1">Description *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase block mb-1">
              What&apos;s Inside / Key Takeaways (1 bullet per line)
            </label>
            <textarea
              rows={3}
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              placeholder={"Step-by-step setup guide\nDone-for-you templates & scripts"}
              className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase block mb-1">
              Who This Book Is For (1 bullet per line)
            </label>
            <textarea
              rows={2}
              value={whoIsItFor}
              onChange={(e) => setWhoIsItFor(e.target.value)}
              placeholder={"Nigerian SME founders\nReal estate & hospitality teams"}
              className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-black uppercase block mb-1">Price (₦ NGN) *</label>
              <input
                type="number"
                required
                min={100}
                value={priceNgn}
                onChange={(e) => setPriceNgn(e.target.value)}
                className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-black uppercase block mb-1">Slash Price (₦)</label>
              <input
                type="number"
                min={0}
                value={originalPriceNgn}
                onChange={(e) => setOriginalPriceNgn(e.target.value)}
                className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-black uppercase block mb-1">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-black uppercase block mb-1">Pages Count</label>
              <input
                type="number"
                value={pagesCount}
                onChange={(e) => setPagesCount(e.target.value)}
                className="w-full rounded-xl border-2 border-[#111111] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-xl border-2 border-dashed border-[#111111] bg-[#F4F3EB] p-3.5 space-y-2">
            <label className="text-xs font-black uppercase flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-[#B45309]" />
              Upload Ebook PDF (Stored Privately in Cloudflare R2)
            </label>
            <input
              type="file"
              accept=".pdf,.epub,.zip"
              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              className="text-xs w-full"
            />
            {existingFileName && !pdfFile && (
              <div className="text-[11px] font-bold text-green-700">
                Current file: {existingFileName}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#111111]/30 bg-[#FAF9F4] p-3 space-y-1.5">
            <label className="text-xs font-black uppercase block">Cover Image (Optional JPG/PNG)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
              className="text-xs w-full"
            />
          </div>

          <div className="flex items-center justify-between text-xs font-bold">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              Featured Dark Card
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border-2 border-[#111111] px-2 py-1 text-xs font-bold"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <Button
            type="submit"
            disabled={saving}
            className="w-full bg-[#111111] text-[#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] font-black uppercase"
          >
            {saving ? "Uploading & Saving..." : editId ? "Save Changes" : "Publish Ebook to Shop"}
          </Button>
        </form>

        {/* Right: Existing Ebooks + Recent Paystack Orders */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111]">
            <h3 className="text-base font-black uppercase mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#B45309]" />
              Your Ebooks ({ebooks.length})
            </h3>
            {loading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : (
              <div className="divide-y divide-border">
                {ebooks.map((b) => (
                  <div key={b.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-black text-sm">
                        <a
                          href={`/shop/${b.slug}/`}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline text-[#111111]"
                        >
                          {b.title}
                        </a>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ₦{Number(b.price_ngn).toLocaleString()} &bull; {b.category} &bull;{" "}
                        {b.file_r2_key ? (
                          <span className="text-green-700 font-bold">PDF Attached</span>
                        ) : (
                          <span className="text-amber-700 font-bold">No PDF Uploaded Yet</span>
                        )}{" "}
                        &bull; {b.downloads_count} sales
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button size="sm" variant="outline" onClick={() => startEdit(b)}>
                        <Edit3 className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(b.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111]">
            <h3 className="text-base font-black uppercase mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#B45309]" />
              Recent Paystack Orders ({orders.length})
            </h3>
            {orders.length === 0 ? (
              <div className="text-xs text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" />
                No ebook orders yet. Share https://salescowboy.com.ng/shop/ to start selling!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-2 pr-3">Customer</th>
                      <th className="py-2 pr-3">Ebook</th>
                      <th className="py-2 pr-3">Amount</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-2 pr-3">
                          <div className="font-bold">{o.customer_name}</div>
                          <div className="text-muted-foreground">{o.customer_email}</div>
                        </td>
                        <td className="py-2 pr-3 font-medium">{o.ebook_title}</td>
                        <td className="py-2 pr-3 font-black">
                          ₦{Number(o.amount_ngn).toLocaleString()}
                        </td>
                        <td className="py-2">
                          <span
                            className={`px-2 py-0.5 rounded-full font-black uppercase text-[10px] ${
                              o.status === "paid"
                                ? "bg-green-100 text-green-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

