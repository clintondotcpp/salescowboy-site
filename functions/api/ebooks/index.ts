// Ebook Catalog (Public GET) & Admin CRUD + R2 PDF/Cover Upload (POST, DELETE)
import {
  EBOOK_CORS,
  ensureEbookTables,
  slugify,
  verifyAdminSession,
  type EbookEnv,
  type EbookRow,
} from "../../lib/ebooks";

export async function onRequest(context: EventContext<EbookEnv, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: EBOOK_CORS });
  }

  try {
    await ensureEbookTables(env.DB);

    // GET: single ebook by slug OR list published ebooks publicly (or all ebooks for admin)
    if (request.method === "GET") {
      const url = new URL(request.url);
      const slugParam = String(url.searchParams.get("slug") || "").trim();

      if (slugParam) {
        const book = await env.DB.prepare(
          "SELECT id, slug, title, subtitle, description, price_ngn, original_price_ngn, cover_url, file_name, category, pages_count, featured, status, downloads_count, highlights, who_is_it_for, created_at FROM ebooks WHERE slug = ? AND status = 'published'"
        )
          .bind(slugParam)
          .first<EbookRow>();
        if (!book) {
          return new Response(JSON.stringify({ success: false, error: "Ebook not found" }), {
            status: 404,
            headers: EBOOK_CORS,
          });
        }
        return new Response(
          JSON.stringify({
            success: true,
            ebook: book,
            paystackConfigured: Boolean(env.PAYSTACK_SECRET_KEY),
          }),
          { status: 200, headers: EBOOK_CORS }
        );
      }

      const includeDrafts =
        url.searchParams.get("all") === "1" && (await verifyAdminSession(request, env.DB));

      const sql = includeDrafts
        ? "SELECT * FROM ebooks ORDER BY featured DESC, id DESC"
        : "SELECT id, slug, title, subtitle, description, price_ngn, original_price_ngn, cover_url, file_name, category, pages_count, featured, status, downloads_count, highlights, who_is_it_for, created_at FROM ebooks WHERE status = 'published' ORDER BY featured DESC, id DESC";

      const res = await env.DB.prepare(sql).all<EbookRow>();
      return new Response(
        JSON.stringify({
          success: true,
          ebooks: res.results || [],
          paystackConfigured: Boolean(env.PAYSTACK_SECRET_KEY),
        }),
        { status: 200, headers: EBOOK_CORS }
      );
    }

    // Admin required for POST / DELETE
    if (!(await verifyAdminSession(request, env.DB))) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: EBOOK_CORS,
      });
    }

    // POST: Create or Update an Ebook (supports multipart/form-data with PDF + Cover upload to R2)
    if (request.method === "POST") {
      const contentType = request.headers.get("Content-Type") || "";
      let id = 0;
      let title = "";
      let subtitle = "";
      let description = "";
      let priceNgn = 0;
      let originalPriceNgn = 0;
      let category = "Digital Growth";
      let pagesCount = 0;
      let featured = 0;
      let status = "published";
      let coverUrl = "";
      let fileR2Key = "";
      let fileName = "";
      let highlights = "";
      let whoIsItFor = "";

      if (contentType.includes("multipart/form-data")) {
        const form = await request.formData();
        id = Number(form.get("id") || 0);
        title = String(form.get("title") || "").trim();
        subtitle = String(form.get("subtitle") || "").trim();
        description = String(form.get("description") || "").trim();
        priceNgn = Math.max(Number(form.get("price_ngn") || 0), 100);
        originalPriceNgn = Math.max(Number(form.get("original_price_ngn") || 0), 0);
        category = String(form.get("category") || "Digital Growth").trim();
        pagesCount = Math.max(Number(form.get("pages_count") || 0), 0);
        featured = String(form.get("featured") || "") === "1" ? 1 : 0;
        status = String(form.get("status") || "published").trim();
        coverUrl = String(form.get("existing_cover_url") || "").trim();
        fileR2Key = String(form.get("existing_file_r2_key") || "").trim();
        fileName = String(form.get("existing_file_name") || "").trim();
        highlights = String(form.get("highlights") || "").trim();
        whoIsItFor = String(form.get("who_is_it_for") || "").trim();

        const slugBase = slugify(title) || `ebook-${Date.now()}`;

        // Handle Ebook PDF upload to R2 (private bucket)
        const pdfFile = form.get("pdf_file") as File | null;
        if (pdfFile && typeof pdfFile.arrayBuffer === "function" && pdfFile.size > 0) {
          const safePdfName = (pdfFile.name || `${slugBase}.pdf`).replace(/[^a-zA-Z0-9._-]/g, "-");
          const key = `ebooks/files/${slugBase}-${Date.now()}-${safePdfName}`;
          await env.BUCKET.put(key, await pdfFile.arrayBuffer(), {
            httpMetadata: { contentType: pdfFile.type || "application/pdf" },
          });
          fileR2Key = key;
          fileName = safePdfName;
        }

        // Handle Cover image upload to R2
        const coverFile = form.get("cover_file") as File | null;
        if (coverFile && typeof coverFile.arrayBuffer === "function" && coverFile.size > 0) {
          const safeCoverName = (coverFile.name || `${slugBase}.jpg`).replace(/[^a-zA-Z0-9._-]/g, "-");
          const coverKey = `ebooks/covers/${slugBase}-${Date.now()}-${safeCoverName}`;
          await env.BUCKET.put(coverKey, await coverFile.arrayBuffer(), {
            httpMetadata: { contentType: coverFile.type || "image/jpeg" },
          });
          coverUrl = `/api/ebooks/cover?key=${encodeURIComponent(coverKey)}`;
        }
      } else {
        const body: any = await request.json();
        id = Number(body.id || 0);
        title = String(body.title || "").trim();
        subtitle = String(body.subtitle || "").trim();
        description = String(body.description || "").trim();
        priceNgn = Math.max(Number(body.price_ngn || 0), 100);
        originalPriceNgn = Math.max(Number(body.original_price_ngn || 0), 0);
        category = String(body.category || "Digital Growth").trim();
        pagesCount = Math.max(Number(body.pages_count || 0), 0);
        featured = body.featured ? 1 : 0;
        status = String(body.status || "published").trim();
        coverUrl = String(body.cover_url || "").trim();
        fileR2Key = String(body.file_r2_key || "").trim();
        fileName = String(body.file_name || "").trim();
        highlights = String(body.highlights || "").trim();
        whoIsItFor = String(body.who_is_it_for || "").trim();
      }

      if (!title || !description) {
        return new Response(
          JSON.stringify({ success: false, error: "Title and description are required" }),
          { status: 400, headers: EBOOK_CORS }
        );
      }

      const nowIso = new Date().toISOString();

      if (id > 0) {
        await env.DB.prepare(
          `UPDATE ebooks
           SET title = ?, subtitle = ?, description = ?, price_ngn = ?, original_price_ngn = ?,
               cover_url = ?, file_r2_key = ?, file_name = ?, category = ?, pages_count = ?,
               featured = ?, status = ?, highlights = ?, who_is_it_for = ?, updated_at = ?
           WHERE id = ?`
        )
          .bind(
            title,
            subtitle,
            description,
            priceNgn,
            originalPriceNgn,
            coverUrl,
            fileR2Key,
            fileName,
            category,
            pagesCount,
            featured,
            status,
            highlights,
            whoIsItFor,
            nowIso,
            id
          )
          .run();

        return new Response(JSON.stringify({ success: true, id, updated: true }), {
          status: 200,
          headers: EBOOK_CORS,
        });
      }

      const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
      const insert = await env.DB.prepare(
        `INSERT INTO ebooks (slug, title, subtitle, description, price_ngn, original_price_ngn, cover_url, file_r2_key, file_name, category, pages_count, featured, status, highlights, who_is_it_for, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          slug,
          title,
          subtitle,
          description,
          priceNgn,
          originalPriceNgn,
          coverUrl,
          fileR2Key,
          fileName,
          category,
          pagesCount,
          featured,
          status,
          highlights,
          whoIsItFor,
          nowIso,
          nowIso
        )
        .run();

      return new Response(
        JSON.stringify({ success: true, id: insert.meta.last_row_id, slug }),
        { status: 201, headers: EBOOK_CORS }
      );
    }

    // DELETE: remove an ebook
    if (request.method === "DELETE") {
      const url = new URL(request.url);
      const id = Number(url.searchParams.get("id") || 0);
      if (!id) {
        return new Response(JSON.stringify({ success: false, error: "id required" }), {
          status: 400,
          headers: EBOOK_CORS,
        });
      }
      await env.DB.prepare("DELETE FROM ebooks WHERE id = ?").bind(id).run();
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: EBOOK_CORS,
      });
    }

    return new Response(JSON.stringify({ success: false, error: "Method not allowed" }), {
      status: 405,
      headers: EBOOK_CORS,
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error?.message || "Server error" }),
      { status: 500, headers: EBOOK_CORS }
    );
  }
}

