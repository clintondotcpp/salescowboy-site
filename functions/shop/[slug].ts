// Dynamic Server-Rendered Ebook Sales Detail Page for ANY new ebook uploaded via /dashboard -> Ebook Shop
import type { EbookEnv, EbookRow } from "../lib/ebooks";

function esc(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function onRequestGet(context: EventContext<EbookEnv, any, any>) {
  // If static pre-rendered page exists (seeded ebooks), serve it directly
  const staticRes = await context.next();
  if (staticRes.status === 200) {
    return staticRes;
  }

  const slug = String(context.params.slug || "").replace(/\/+$/, "");
  if (!slug) return staticRes;

  try {
    const book = await context.env.DB.prepare(
      "SELECT * FROM ebooks WHERE slug = ? AND status = 'published'"
    )
      .bind(slug)
      .first<EbookRow>();

    if (!book) return staticRes;

    const highlights = (book.highlights || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const whoItems = (book.who_is_it_for || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const priceFormatted = Number(book.price_ngn).toLocaleString();
    const origFormatted =
      book.original_price_ngn > book.price_ngn
        ? `<span style="text-decoration:line-through;color:#787770;font-size:18px;margin-left:10px;">&#8358;${Number(
            book.original_price_ngn
          ).toLocaleString()}</span>`
        : "";

    const html = `<!DOCTYPE html>
<html lang="en-NG">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(book.title)} | Sales Cowboy Ebook Shop</title>
  <meta name="description" content="${esc(book.description)}" />
  <link rel="canonical" href="https://salescowboy.com.ng/shop/${esc(book.slug)}/" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-L06M0D0Q07"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-L06M0D0Q07');</script>
  <style>
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; background:#F4F3EB; color:#111111; line-height:1.6; }
    header { background:#F4F3EB; border-bottom:2px solid #111111; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; }
    header a { color:#111111; text-decoration:none; font-weight:900; text-transform:uppercase; font-size:13px; }
    .wrap { max-width:1120px; margin:40px auto; padding:0 20px 60px; }
    .grid { display:grid; grid-template-columns:1.35fr 0.95fr; gap:36px; align-items:start; }
    @media (max-width:860px){ .grid { grid-template-columns:1fr; } }
    .pill { display:inline-block; background:#F5D01E; border:2px solid #111111; border-radius:999px; padding:5px 14px; font-size:12px; font-weight:900; text-transform:uppercase; margin-bottom:14px; }
    h1 { font-size:44px; font-weight:900; text-transform:uppercase; line-height:1.03; letter-spacing:-0.02em; }
    .sub { font-size:20px; font-weight:700; color:#B45309; margin-top:12px; }
    .desc { font-size:16px; color:#4A4943; margin-top:16px; }
    .cover { margin-top:24px; border:2px solid #111111; border-radius:24px; overflow:hidden; box-shadow:8px 8px 0 #111111; background:#111111; color:#F4F3EB; }
    .cover img { width:100%; max-height:420px; object-fit:cover; display:block; }
    .card { background:#FFFFFF; border:2px solid #111111; border-radius:24px; padding:28px; box-shadow:8px 8px 0 #111111; }
    .price { font-size:38px; font-weight:900; margin:6px 0 18px; }
    label { display:block; font-size:12px; font-weight:900; text-transform:uppercase; margin:12px 0 5px; }
    input { width:100%; border:2px solid #111111; border-radius:12px; padding:11px 14px; font-size:14px; background:#F4F3EB; }
    button { width:100%; margin-top:18px; border:2px solid #111111; border-radius:999px; background:#111111; color:#F5D01E; padding:15px; font-size:14px; font-weight:900; text-transform:uppercase; cursor:pointer; box-shadow:4px 4px 0 #F5D01E; }
    .sec { margin-top:48px; padding-top:36px; border-top:2px solid #111111; }
    .hl-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-top:20px; }
    @media (max-width:700px){ .hl-grid { grid-template-columns:1fr; } }
    .hl-card { background:#FFFFFF; border:2px solid #111111; border-radius:20px; padding:20px; box-shadow:5px 5px 0 #111111; font-weight:700; }
    #verify-banner { display:none; margin-bottom:28px; background:#111111; color:#F4F3EB; border:2px solid #111111; border-radius:24px; padding:26px; box-shadow:8px 8px 0 #F5D01E; }
    #verify-banner a { display:inline-block; margin-top:12px; background:#F5D01E; color:#111111; padding:12px 24px; border-radius:999px; font-weight:900; text-decoration:none; text-transform:uppercase; font-size:13px; }
  </style>
</head>
<body>
  <header>
    <a href="/">Sales Cowboy Marketing Solutions</a>
    <a href="/shop/">&larr; All Ebooks</a>
  </header>
  <div class="wrap">
    <div id="verify-banner"></div>
    <div class="grid">
      <div>
        <span class="pill">${esc(book.category || "Digital Playbook")}</span>
        <h1>${esc(book.title)}</h1>
        ${book.subtitle ? `<div class="sub">${esc(book.subtitle)}</div>` : ""}
        <p class="desc">${esc(book.description)}</p>
        ${
          book.cover_url
            ? `<div class="cover"><img src="${esc(book.cover_url)}" alt="${esc(book.title)}" /></div>`
            : ""
        }
      </div>
      <div class="card">
        <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:#787770;">One-Time Price</div>
        <div class="price">&#8358;${priceFormatted}${origFormatted}</div>
        <form id="paystack-form">
          <label>Full Name *</label>
          <input id="b-name" required placeholder="Enter your full name" />
          <label>Email Address *</label>
          <input id="b-email" type="email" required placeholder="you@company.com" />
          <label>WhatsApp Phone</label>
          <input id="b-phone" type="tel" placeholder="+234 80..." />
          <div id="err-box" style="color:#b91c1c;font-size:12px;font-weight:700;margin-top:10px;"></div>
          <button id="pay-btn" type="submit">Get Instant Access - &#8358;${priceFormatted}</button>
        </form>
        <p style="font-size:12px;color:#4A4943;margin-top:14px;text-align:center;font-weight:600;">Secured by Paystack &bull; Instant PDF Download</p>
      </div>
    </div>

    ${
      highlights.length > 0
        ? `<div class="sec"><h2 style="font-size:32px;font-weight:900;text-transform:uppercase;">What You'll Learn</h2><div class="hl-grid">${highlights
            .map((h) => `<div class="hl-card">${esc(h)}</div>`)
            .join("")}</div></div>`
        : ""
    }

    ${
      whoItems.length > 0
        ? `<div class="sec"><h2 style="font-size:28px;font-weight:900;text-transform:uppercase;margin-bottom:16px;">Who This Book Is For</h2><div class="card">${whoItems
            .map((w) => `<div style="margin-bottom:10px;font-weight:700;">&#10003; ${esc(w)}</div>`)
            .join("")}</div></div>`
        : ""
    }
  </div>
  <script>
    const EBOOK_ID = ${Number(book.id)};
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("reference") || params.get("trxref");
    if (ref) {
      const b = document.getElementById("verify-banner");
      b.style.display = "block";
      b.innerHTML = "<strong>Verifying your Paystack payment...</strong>";
      fetch("/api/ebooks/verify?reference=" + encodeURIComponent(ref))
        .then(r => r.json())
        .then(d => {
          if (d.success && d.order) {
            b.innerHTML = '<div style="font-size:22px;font-weight:900;color:#F5D01E;">PAYMENT CONFIRMED!</div><div style="margin-top:6px;">Order ' + d.order.reference + ' verified. Click below to download your PDF:</div>' +
              (d.order.has_file ? '<a href="' + d.order.download_url + '">Download Ebook PDF Now</a>' : '<a href="https://wa.me/2348104933232">Claim Your Copy on WhatsApp</a>');
          } else {
            b.innerHTML = "Could not verify payment: " + (d.error || "Please refresh.");
          }
        });
    }
    document.getElementById("paystack-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("pay-btn");
      const err = document.getElementById("err-box");
      err.textContent = "";
      btn.disabled = true;
      btn.textContent = "Opening Paystack...";
      try {
        const res = await fetch("/api/ebooks/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ebook_id: EBOOK_ID,
            name: document.getElementById("b-name").value.trim(),
            email: document.getElementById("b-email").value.trim(),
            phone: document.getElementById("b-phone").value.trim(),
          })
        });
        const data = await res.json();
        if (data.success && data.authorization_url) {
          window.location.href = data.authorization_url;
        } else {
          err.textContent = data.error || "Checkout failed. Please try again.";
          btn.disabled = false;
        }
      } catch {
        err.textContent = "Network error. Please retry.";
        btn.disabled = false;
      }
    });
  </script>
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

