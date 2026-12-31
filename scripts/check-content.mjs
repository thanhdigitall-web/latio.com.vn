// Kiểm tra nội dung trước khi đăng: node scripts/check-content.mjs
// Lỗi (✗) thì dừng, cảnh báo (!) thì cho qua.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const errors = [];
const warnings = [];
const read = (f) => fs.readFileSync(f, "utf8");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

/* 1. Quy ước chung cho mã nguồn và bài viết */
const files = [...walk("src"), ...walk("content")].filter((f) => /\.(tsx?|md|json|css)$/.test(f));
const BANNED = [
  [/latiogroup@gmail\.com/, "email cũ, dùng COMPANY_INFO.email"],
  [/(event|tech|media|branding)\.latio\.com\.vn/, "tên miền con chưa hoạt động"],
];
for (const f of files) {
  const text = read(f);
  if (!f.endsWith("_guide.md") && text.includes("—")) errors.push(`${f}: có dấu "—", đổi thành "-"`);
  for (const [re, why] of BANNED) if (re.test(text)) errors.push(`${f}: ${why}`);
}

/* 2. Bài blog */
const BLOG = "content/blog";
const categories = [...read("src/data/blog-categories.ts").matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]);
const posts = fs.readdirSync(BLOG).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
const slugs = new Set(posts.map((f) => f.replace(/\.md$/, "")));
const titles = new Map();
for (const f of posts) {
  let doc;
  try {
    doc = matter(read(path.join(BLOG, f)));
  } catch (e) {
    errors.push(`${f}: phần đầu bài sai cú pháp (${e.message.split("\n")[0]})`);
    continue;
  }
  const { data, content } = doc;
  for (const k of ["title", "description", "date", "category", "keyword"]) {
    if (!data[k]) errors.push(`${f}: thiếu "${k}"`);
  }
  if (data.category && !categories.includes(data.category)) errors.push(`${f}: chuyên mục "${data.category}" không tồn tại`);
  const t = String(data.title ?? "");
  if (titles.has(t)) errors.push(`${f}: trùng tiêu đề với ${titles.get(t)}`);
  titles.set(t, f);
  if (t.length > 72) warnings.push(`${f}: tiêu đề ${t.length} ký tự`);
  const d = String(data.description ?? "").length;
  if (d < 110 || d > 170) warnings.push(`${f}: mô tả ${d} ký tự (nên 140-160)`);
  if (/^# /m.test(content)) errors.push(`${f}: có tiêu đề H1 trong thân bài`);
  if (!data.faq?.length) warnings.push(`${f}: chưa có FAQ`);
  for (const m of content.matchAll(/\]\((?:https:\/\/latio\.com\.vn)?\/blog\/([a-z0-9-]+)\/?(?:#[^)]*)?\)/g)) {
    if (!slugs.has(m[1])) errors.push(`${f}: liên kết tới bài không tồn tại /blog/${m[1]}`);
  }
}

/* 3. Số liệu dự án phải có nguồn và giai đoạn */
const corp = read("src/data/corporate.ts");
const cases = corp.slice(corp.indexOf("export const CASE_STUDIES"), corp.indexOf("export function getCaseStudyBySlug"));
for (const block of cases.split(/\n  \{\n/).slice(1)) {
  const slug = block.match(/slug: "([^"]+)"/)?.[1];
  if (/results: \[/.test(block) && !(/resultSource:/.test(block) && /resultPeriod:/.test(block))) {
    errors.push(`Dự án ${slug}: có số liệu nhưng thiếu nguồn hoặc giai đoạn`);
  }
}

warnings.forEach((w) => console.log(`! ${w}`));
errors.forEach((e) => console.log(`✗ ${e}`));
console.log(`\nĐã kiểm tra ${files.length} file, ${posts.length} bài blog: ${errors.length} lỗi, ${warnings.length} cảnh báo.`);
process.exit(errors.length ? 1 : 0);
