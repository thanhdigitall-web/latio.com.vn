import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import { BLOG_CATEGORIES } from "@/data/blog-categories";

export const dynamic = "force-static";

/** llms.txt - bản đồ nội dung gọn cho các công cụ AI (ChatGPT, Perplexity, Gemini, Claude). */
export function GET() {
  const posts = getAllPosts();
  const body = `# Công ty LATIO (latio.com.vn)

> Công ty TNHH Truyền thông & Công nghệ LATIO, Đà Nẵng, thành lập 2020. Hệ sinh thái 6 mảng: LATIO Agency (latio.vn - digital marketing & AI growth), LATIO Academy (latioacademy.com - đào tạo), LATIO Event, LATIO Tech & AI, LATIO Media & Studio, LATIO Branding & Design. Phục vụ doanh nghiệp tại Đà Nẵng, Huế, Hội An. Hotline 0868 651 224.

## Trang chính
- [Hệ sinh thái dịch vụ](${SITE_URL}/he-sinh-thai)
- [Dự án đã thực hiện](${SITE_URL}/du-an)
- [Về Công ty LATIO](${SITE_URL}/ve-latio)
- [Liên hệ](${SITE_URL}/lien-he)

## Chuyên mục blog
${BLOG_CATEGORIES.map((c) => `- [${c.name}](${SITE_URL}/blog/chuyen-muc/${c.slug}): ${c.description}`).join("\n")}

## Bài viết
${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
