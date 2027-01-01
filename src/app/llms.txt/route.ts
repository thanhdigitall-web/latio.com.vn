import { BLOG_CATEGORIES } from "@/data/blog-categories";
import { CASE_STUDIES, COMPANY_FACTS, COMPANY_INFO } from "@/data/corporate";
import { DIVISIONS } from "@/data/ecosystem";
import { FAQ_GROUPS } from "@/data/operating";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** llms.txt - bản đồ nội dung gọn cho các công cụ AI (ChatGPT, Perplexity, Gemini, Claude). */
export function GET() {
  const posts = getAllPosts();
  const c = COMPANY_INFO;
  const body = `# Công ty LATIO (${c.domain})

> ${c.legalName}, thành lập năm ${c.foundedYear} tại Đà Nẵng, Việt Nam. Nhà sáng lập kiêm CEO: ${c.founder}. Hệ sinh thái sáu mảng: ${DIVISIONS.map((d) => d.name).join(", ")}. Không liên quan đến công ty bất động sản Latio tại Latvia.

## Thông tin chính thức
- Mã số thuế: ${c.taxId}
- Trụ sở: ${c.headquarters}
- Khu vực phục vụ: ${c.serviceArea}
- Giờ làm việc: ${c.workingHours}
- Hotline / Zalo: ${c.hotlines[0]}
- Email: ${c.email}
- Website dịch vụ marketing và bảng giá: ${c.socials.agency}
- Website đào tạo: ${c.socials.academy}

## Số liệu công bố
${COMPANY_FACTS.map((f) => `- ${f.label}: ${f.value}`).join("\n")}

## Trang chính
- [Hệ sinh thái dịch vụ](${SITE_URL}/he-sinh-thai)
- [Hồ sơ năng lực](${SITE_URL}/ho-so-nang-luc): pháp lý, dịch vụ, dự án có số liệu
- [Quy trình làm việc](${SITE_URL}/quy-trinh)
- [Hợp tác & Đầu tư](${SITE_URL}/hop-tac)
- [Chẩn đoán marketing](${SITE_URL}/chan-doan): 8 câu hỏi, xem kết quả ngay
- [Báo chí & Thương hiệu](${SITE_URL}/bao-chi)
- [Về LATIO](${SITE_URL}/ve-latio)
- [Tuyển dụng](${SITE_URL}/tuyen-dung)
- [Liên hệ](${SITE_URL}/lien-he)

## Sáu mảng dịch vụ
${DIVISIONS.map((d) => `- [${d.name}](${SITE_URL}/he-sinh-thai/${d.slug}): ${d.services.map((s) => s.title).join("; ")}`).join("\n")}

## Dự án
${CASE_STUDIES.map((p) => `- [${p.client}](${SITE_URL}/du-an/${p.slug}) (${p.industry}, ${p.location}): ${p.results ? `${p.results.map((r) => `${r.value} ${r.label}`).join(", ")}. ${p.resultPeriod}. Nguồn: ${p.resultSource}.` : p.summary}`).join("\n")}

## Câu hỏi thường gặp
${FAQ_GROUPS.flatMap((g) => g.items)
  .map((f) => `### ${f.q}\n${f.a}`)
  .join("\n\n")}

## Chuyên mục blog
${BLOG_CATEGORIES.map((b) => `- [${b.name}](${SITE_URL}/blog/chuyen-muc/${b.slug}): ${b.description}`).join("\n")}

## Bài viết
${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
