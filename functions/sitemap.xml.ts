// Dynamic sitemap.xml combining all public static routes + live published D1 blog posts
interface Env {
  DB: D1Database;
}

const STATIC_ROUTES: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/software-development/", priority: "0.95", changefreq: "weekly" },
  { path: "/ecommerce/", priority: "0.9", changefreq: "weekly" },
  { path: "/real-estate/", priority: "0.9", changefreq: "weekly" },
  { path: "/real-estate-agents/", priority: "0.9", changefreq: "weekly" },
  { path: "/hospitality/", priority: "0.9", changefreq: "weekly" },
  { path: "/hotels/", priority: "0.85", changefreq: "weekly" },
  { path: "/shortlets/", priority: "0.85", changefreq: "weekly" },
  { path: "/seo/", priority: "0.9", changefreq: "weekly" },
  { path: "/advertising/", priority: "0.9", changefreq: "weekly" },
  { path: "/social-media-management/", priority: "0.9", changefreq: "weekly" },
  { path: "/crm-ai-automation/", priority: "0.85", changefreq: "weekly" },
  { path: "/video-production/", priority: "0.85", changefreq: "monthly" },
  { path: "/corporate-branding/", priority: "0.85", changefreq: "monthly" },
  { path: "/cac-registration/", priority: "0.85", changefreq: "monthly" },
  { path: "/content-creation/", priority: "0.8", changefreq: "monthly" },
  { path: "/influencer-marketing/", priority: "0.8", changefreq: "monthly" },
  { path: "/local-marketing/", priority: "0.85", changefreq: "monthly" },
  { path: "/market-research/", priority: "0.8", changefreq: "monthly" },
  { path: "/website-maintenance/", priority: "0.8", changefreq: "monthly" },
  { path: "/website-promo/", priority: "0.9", changefreq: "weekly" },
  { path: "/web-app-promo/", priority: "0.9", changefreq: "weekly" },
  { path: "/invoice/", priority: "0.9", changefreq: "weekly" },
  // City Local SEO Pages
  { path: "/web-development-lagos/", priority: "0.9", changefreq: "weekly" },
  { path: "/digital-marketing-agency-abuja/", priority: "0.9", changefreq: "weekly" },
  { path: "/web-design-port-harcourt/", priority: "0.85", changefreq: "weekly" },
  { path: "/web-design-owerri/", priority: "0.85", changefreq: "weekly" },
  // Industry Solution Pages
  { path: "/solutions/real-estate-proptech-apps/", priority: "0.9", changefreq: "weekly" },
  { path: "/solutions/logistics-dispatch-software/", priority: "0.9", changefreq: "weekly" },
  { path: "/solutions/school-erp-cbt-software/", priority: "0.9", changefreq: "weekly" },
  { path: "/solutions/ecommerce-mobile-apps-nigeria/", priority: "0.9", changefreq: "weekly" },
  // Blog Index & Seeded High-ROI Articles
  { path: "/blog/", priority: "0.9", changefreq: "daily" },
  { path: "/blog/cost-of-building-a-website-in-nigeria-2026/", priority: "0.85", changefreq: "monthly" },
  { path: "/blog/cost-of-building-a-mobile-app-in-nigeria/", priority: "0.85", changefreq: "monthly" },
  { path: "/blog/social-media-management-prices-nigeria/", priority: "0.85", changefreq: "monthly" },
  { path: "/blog/cac-registration-cost-nigeria-business-name-vs-ltd/", priority: "0.85", changefreq: "monthly" },
  { path: "/blog/hotel-direct-booking-website-vs-booking-com-nigeria/", priority: "0.85", changefreq: "monthly" },
  // Legal
  { path: "/privacy-policy/", priority: "0.4", changefreq: "yearly" },
  { path: "/terms/", priority: "0.4", changefreq: "yearly" },
];

export async function onRequestGet(context: EventContext<Env, any, any>) {
  const { env } = context;
  const baseUrl = "https://salescowboy.com.ng";
  const today = new Date().toISOString().split("T")[0];

  const seenPaths = new Set<string>(STATIC_ROUTES.map((r) => r.path));
  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = STATIC_ROUTES.map(
    (r) => ({
      loc: `${baseUrl}${r.path}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
    })
  );

  // Append any newly published D1 blog posts created via the Admin Dashboard
  try {
    const dbPosts = await env.DB.prepare(
      "SELECT slug, updated_at, published_at FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC"
    ).all<{ slug: string; updated_at?: string; published_at?: string }>();

    for (const post of dbPosts.results || []) {
      const path = `/blog/${post.slug}/`;
      if (!seenPaths.has(path)) {
        seenPaths.add(path);
        const modDate = (post.updated_at || post.published_at || today).split("T")[0];
        urls.push({
          loc: `${baseUrl}${path}`,
          lastmod: modDate,
          changefreq: "weekly",
          priority: "0.85",
        });
      }
    }
  } catch {
    // Fallback cleanly to static routes if table doesn't exist yet
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
