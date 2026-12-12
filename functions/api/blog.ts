// Blog management & public read API backed by Cloudflare D1
interface Env {
  DB: D1Database;
}

const CORS_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

async function ensureBlogTable(env: Env) {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      category TEXT DEFAULT 'Digital Marketing',
      tags TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      author TEXT DEFAULT 'Sales Cowboy Editorial Team',
      meta_title TEXT DEFAULT '',
      meta_description TEXT DEFAULT '',
      keywords TEXT DEFAULT '',
      read_time TEXT DEFAULT '5 min read',
      status TEXT DEFAULT 'published',
      published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();
}

async function verifyAuth(request: Request, env: Env): Promise<{ authenticated: boolean; user?: any }> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { authenticated: false };
  }

  const token = authHeader.substring(7);
  const sessionResult = await env.DB.prepare(`
    SELECT s.user_id, u.email, u.name, u.role
    FROM sessions s
    JOIN users u ON s.user_id = u.id
    WHERE s.token = ? AND s.expires_at > ?
  `)
    .bind(token, new Date().toISOString())
    .first<{ user_id: number; email: string; name: string; role: string }>();

  if (!sessionResult) {
    return { authenticated: false };
  }

  return {
    authenticated: true,
    user: {
      id: sessionResult.user_id,
      email: sessionResult.email,
      name: sessionResult.name,
      role: sessionResult.role,
    },
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function onRequest(context: EventContext<Env, any, any>) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  try {
    await ensureBlogTable(env);

    // Public or Admin GET
    if (request.method === "GET") {
      const url = new URL(request.url);
      const slug = url.searchParams.get("slug");
      const includeAll = url.searchParams.get("all") === "true";

      if (slug) {
        const auth = await verifyAuth(request, env);
        const query = auth.authenticated
          ? "SELECT * FROM blog_posts WHERE slug = ?"
          : "SELECT * FROM blog_posts WHERE slug = ? AND status = 'published'";
        const post = await env.DB.prepare(query).bind(slug).first();
        if (!post) {
          return new Response(JSON.stringify({ success: false, error: "Post not found" }), {
            status: 404,
            headers: CORS_HEADERS,
          });
        }
        return new Response(JSON.stringify({ success: true, data: post }), {
          headers: CORS_HEADERS,
        });
      }

      if (includeAll) {
        const auth = await verifyAuth(request, env);
        if (!auth.authenticated) {
          return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
            status: 401,
            headers: CORS_HEADERS,
          });
        }
        const allPosts = await env.DB.prepare(
          "SELECT * FROM blog_posts ORDER BY created_at DESC"
        ).all();
        return new Response(JSON.stringify({ success: true, data: allPosts.results || [] }), {
          headers: CORS_HEADERS,
        });
      }

      const publishedPosts = await env.DB.prepare(
        "SELECT * FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC, created_at DESC"
      ).all();
      return new Response(JSON.stringify({ success: true, data: publishedPosts.results || [] }), {
        headers: CORS_HEADERS,
      });
    }

    // All mutations require admin authentication
    const auth = await verifyAuth(request, env);
    if (!auth.authenticated) {
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), {
        status: 401,
        headers: CORS_HEADERS,
      });
    }

    if (request.method === "POST") {
      const body = (await request.json()) as any;
      if (!body.title || !body.content) {
        return new Response(JSON.stringify({ success: false, error: "Title and content are required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      const finalSlug = slugify(body.slug || body.title);
      const now = new Date().toISOString();
      const status = body.status === "draft" ? "draft" : "published";
      const excerpt = body.excerpt || body.content.replace(/[#*_`>\[\]]/g, "").slice(0, 180) + "...";

      const result = await env.DB.prepare(`
        INSERT INTO blog_posts (
          slug, title, excerpt, content, category, tags, cover_image,
          author, meta_title, meta_description, keywords, read_time,
          status, published_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
        .bind(
          finalSlug,
          body.title.trim(),
          excerpt.trim(),
          body.content,
          body.category || "Digital Marketing",
          body.tags || "",
          body.cover_image || "",
          body.author || auth.user?.name || "Sales Cowboy Editorial Team",
          body.meta_title || body.title.trim(),
          body.meta_description || excerpt.trim(),
          body.keywords || body.tags || "",
          body.read_time || "5 min read",
          status,
          body.published_at || now,
          now,
          now
        )
        .run();

      const created = await env.DB.prepare("SELECT * FROM blog_posts WHERE id = ?")
        .bind(result.meta.last_row_id)
        .first();

      return new Response(JSON.stringify({ success: true, data: created }), {
        status: 201,
        headers: CORS_HEADERS,
      });
    }

    if (request.method === "PATCH") {
      const body = (await request.json()) as any;
      if (!body.id) {
        return new Response(JSON.stringify({ success: false, error: "Post ID is required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      const fields = [
        "slug",
        "title",
        "excerpt",
        "content",
        "category",
        "tags",
        "cover_image",
        "author",
        "meta_title",
        "meta_description",
        "keywords",
        "read_time",
        "status",
        "published_at",
      ];

      const updates: string[] = [];
      const params: any[] = [];

      for (const f of fields) {
        if (body[f] !== undefined) {
          updates.push(`${f} = ?`);
          params.push(f === "slug" ? slugify(body[f]) : body[f]);
        }
      }

      if (updates.length === 0) {
        return new Response(JSON.stringify({ success: false, error: "No fields to update" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      updates.push("updated_at = ?");
      params.push(new Date().toISOString());
      params.push(body.id);

      await env.DB.prepare(`UPDATE blog_posts SET ${updates.join(", ")} WHERE id = ?`)
        .bind(...params)
        .run();

      const updated = await env.DB.prepare("SELECT * FROM blog_posts WHERE id = ?")
        .bind(body.id)
        .first();

      return new Response(JSON.stringify({ success: true, data: updated }), {
        headers: CORS_HEADERS,
      });
    }

    if (request.method === "DELETE") {
      const url = new URL(request.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return new Response(JSON.stringify({ success: false, error: "Post ID is required" }), {
          status: 400,
          headers: CORS_HEADERS,
        });
      }

      await env.DB.prepare("DELETE FROM blog_posts WHERE id = ?").bind(id).run();
      return new Response(JSON.stringify({ success: true }), { headers: CORS_HEADERS });
    }

    return new Response(JSON.stringify({ success: false, error: "Method not allowed" }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ success: false, error: err?.message || "Internal server error" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
