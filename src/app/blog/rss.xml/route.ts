import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const posts = getAllPosts().slice(0, 50);
  const items = posts
    .map(
      (p) => `<item>
<title>${esc(p.title)}</title>
<link>${SITE_URL}/blog/${p.slug}</link>
<guid isPermaLink="true">${SITE_URL}/blog/${p.slug}</guid>
<pubDate>${new Date(`${p.date}T08:00:00+07:00`).toUTCString()}</pubDate>
<category>${esc(p.category.name)}</category>
<description>${esc(p.description)}</description>
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Blog LATIO</title>
<link>${SITE_URL}/blog</link>
<description>Mỗi ngày một bài thực chiến về marketing, AI, thương hiệu và kinh doanh miền Trung.</description>
<language>vi</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
