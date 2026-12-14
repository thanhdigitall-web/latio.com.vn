import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { getCategory, type BlogCategory } from "@/data/blog-categories";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface FaqItem {
  q: string;
  a: string;
}

export interface SourceItem {
  title: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description, 140-160 ký tự */
  description: string;
  /** YYYY-MM-DD */
  date: string;
  updated: string;
  category: BlogCategory;
  keyword: string;
  tags: string[];
  author: string;
  /** Ý chính trả lời nhanh - khối "Tóm tắt nhanh" cho người đọc và AI */
  tldr: string[];
  faq: FaqItem[];
  sources: SourceItem[];
  /** Ảnh bìa riêng (tùy chọn). Không có thì dùng ảnh bìa tự sinh. */
  cover?: string;
  coverImage: string;
  html: string;
  toc: { id: string; text: string }[];
  readingMinutes: number;
  wordCount: number;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
}

function render(markdown: string) {
  const toc: { id: string; text: string }[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = stripTags(inner);
        let id = slugify(text) || "muc";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes("latio.com.vn");
        const t = title ? ` title="${title}"` : "";
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      table(token) {
        const head = token.header
          .map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`)
          .join("");
        const body = token.rows
          .map(
            (r) =>
              `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`,
          )
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(markdown) as string;
  return { html, toc };
}

function toStr(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v == null ? "" : String(v);
}

function readPost(file: string): BlogPost | null {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.draft) return null;
  const slug = file.replace(/\.md$/, "");
  const category = getCategory(String(data.category));
  if (!category) throw new Error(`Bài ${file}: chuyên mục "${data.category}" không tồn tại`);
  const { html, toc } = render(content);
  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const date = toStr(data.date);
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date,
    updated: toStr(data.updated) || date,
    category,
    keyword: String(data.keyword ?? ""),
    tags: (data.tags as string[]) ?? [],
    author: String(data.author ?? "Lê Văn Thạnh"),
    tldr: (data.tldr as string[]) ?? [],
    faq: (data.faq as FaqItem[]) ?? [],
    sources: (data.sources as SourceItem[]) ?? [],
    cover: data.cover ? String(data.cover) : undefined,
    coverImage: data.cover ? String(data.cover) : `/blog/${slug}/opengraph-image`,
    html,
    toc,
    readingMinutes: Math.max(1, Math.round(wordCount / 220)),
    wordCount,
  };
}

let cache: BlogPost[] | null = null;

/** Tất cả bài đã đến ngày đăng, mới nhất trước. */
export function getAllPosts(): BlogPost[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  if (!fs.existsSync(BLOG_DIR)) return [];
  const today = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
  const posts = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .filter((p): p is BlogPost => !!p && p.date <= today)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  cache = posts;
  return posts;
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  const score = (p: BlogPost) =>
    (p.category.slug === post.category.slug ? 3 : 0) +
    p.tags.filter((t) => post.tags.includes(t)).length;
  return others.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export function formatDateVi(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
