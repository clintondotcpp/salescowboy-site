// Server-rendered SEO fallback for newly published D1 blog posts created via Admin Dashboard
interface Env {
  DB: D1Database;
}

function escapeHtml(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderMarkdownLite(md: string): string {
  const lines = (md || "").split("\n");
  const out: string[] = [];
  let inList = false;

  const formatInline = (text: string) =>
    escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:#B45309;text-decoration:underline;font-weight:600;">$1</a>');

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
      continue;
    }
    if (line.startsWith("### ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h3 style="font-size:1.25rem;font-weight:700;margin-top:1.75rem;margin-bottom:0.5rem;color:#2E1C10;">${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith("## ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h2 style="font-size:1.55rem;font-weight:800;margin-top:2.25rem;margin-bottom:0.75rem;color:#2E1C10;">${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!inList) {
        out.push('<ul style="margin:0.75rem 0 1.25rem 1.25rem;list-style:disc;line-height:1.8;">');
        inList = true;
      }
      out.push(`<li style="margin-bottom:0.35rem;">${formatInline(line.slice(2))}</li>`);
    } else {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<p style="margin-bottom:1.1rem;line-height:1.8;color:#3E2F26;">${formatInline(line)}</p>`);
    }
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

export async function onRequestGet(context: EventContext<Env, any, any>) {
  // First check if a static exported page exists (e.g. our seeded posts)
  const staticRes = await context.next();
  if (staticRes.status === 200) {
    return staticRes;
  }

  const slug = String(context.params.slug || "").replace(/\/+$/, "");
  if (!slug) return staticRes;

  try {
    const post = await context.env.DB.prepare(
      "SELECT * FROM blog_posts WHERE slug = ? AND status = 'published'"
    )
      .bind(slug)
      .first<any>();

    if (!post) {
      return staticRes;
    }

    const canonical = `https://salescowboy.com.ng/blog/${post.slug}/`;
    const metaTitle = escapeHtml(post.meta_title || post.title);
    const metaDesc = escapeHtml(post.meta_description || post.excerpt);
    const articleJsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.meta_description || post.excerpt,
      author: { "@type": "Organization", name: post.author || "Sales Cowboy Marketing Solutions" },
      publisher: {
        "@type": "Organization",
        name: "Sales Cowboy Marketing Solutions",
        logo: { "@type": "ImageObject", url: "https://salescowboy.com.ng/assets/salescowboy-logo.png" },
      },
      datePublished: post.published_at || post.created_at,
      dateModified: post.updated_at || post.published_at || post.created_at,
      mainEntityOfPage: canonical,
    });

    const html = `<!DOCTYPE html>
<html lang="en-NG">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${metaTitle} | Sales Cowboy Marketing Solutions</title>
  <meta name="description" content="${metaDesc}" />
  <meta name="keywords" content="${escapeHtml(post.keywords || post.tags || "")}" />
  <meta name="google-site-verification" content="5iMcsN1_wh1-CzLTEkZniLKI01V0_s1ns6lv1heczB0" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${metaTitle}" />
  <meta property="og:description" content="${metaDesc}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${canonical}" />
  <script type="application/ld+json">${articleJsonLd}</script>
  <style>
    body { margin:0; font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; background:#FAF7F2; color:#2E1C10; }
    header { background:#FFFFFF; border-bottom:1px solid #E6DDD0; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; }
    header a { color:#2E1C10; text-decoration:none; font-weight:700; }
    main { max-width:820px; margin:40px auto; padding:36px 28px; background:#FFFFFF; border:1px solid #E6DDD0; border-radius:14px; }
    .badge { display:inline-block; background:#FEF3C7; color:#B45309; padding:4px 12px; border-radius:999px; font-size:12px; font-weight:700; text-transform:uppercase; }
    h1 { font-size:2.1rem; line-height:1.2; margin:14px 0 12px; font-weight:900; }
    .meta { font-size:13px; color:#6E5A4F; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid #E6DDD0; }
    .cta { margin-top:36px; background:#0F172A; color:#FFFFFF; padding:24px; border-radius:12px; text-align:center; }
    .cta a { display:inline-block; margin-top:12px; background:#D97706; color:#FFFFFF; padding:10px 22px; border-radius:8px; text-decoration:none; font-weight:700; }
  </style>
</head>
<body>
  <header>
    <a href="/">Sales Cowboy Marketing Solutions</a>
    <nav style="display:flex;gap:18px;font-size:14px;">
      <a href="/blog/">Blog</a>
      <a href="/software-development/">Software</a>
      <a href="/seo/">SEO</a>
      <a href="/#contact">Get Proposal</a>
    </nav>
  </header>
  <main>
    <span class="badge">${escapeHtml(post.category || "Insights")}</span>
    <h1>${escapeHtml(post.title)}</h1>
    <div class="meta">By ${escapeHtml(post.author || "Sales Cowboy Editorial Team")} &bull; ${escapeHtml(post.read_time || "5 min read")}</div>
    <article>${renderMarkdownLite(post.content)}</article>
    <div class="cta">
      <div style="font-size:18px;font-weight:800;">Ready to Grow Your Business With Sales Cowboy?</div>
      <div style="font-size:14px;color:#CBD5E1;margin-top:6px;">Web &amp; Mobile Apps, SEO, Paid Ads &amp; Social Media Management across Nigeria.</div>
      <a href="https://wa.me/2348104933232?text=Hi%20Sales%20Cowboy!%20I%20read%20your%20blog%20article%20and%20want%20to%20discuss%20a%20project.">Chat on WhatsApp</a>
    </div>
  </main>
</body>
</html>`;

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch {
    return staticRes;
  }
}
