// Soi website đang chạy: node scripts/check-site.mjs http://localhost:3000
// Không truyền địa chỉ thì soi https://latio.com.vn
const base = (process.argv[2] || "https://latio.com.vn").replace(/\/$/, "");
const PROD = "https://latio.com.vn";
const errors = [];
const warnings = [];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]).replace(PROD, ""));
const pages = new Set(urls.map((u) => u || "/"));
const links = new Map();
const seen = { title: new Map(), description: new Map() };

async function inspect(p) {
  const res = await fetch(base + p);
  if (res.status !== 200) return errors.push(`${p}: HTTP ${res.status}`);
  const html = await res.text();
  const title = decode(html.match(/<title>([^<]*)/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title) errors.push(`${p}: thiếu tiêu đề`);
  if (!description) errors.push(`${p}: thiếu mô tả`);
  if (canonical !== PROD + (p === "/" ? "" : p)) errors.push(`${p}: canonical sai (${canonical})`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) errors.push(`${p}: có ${h1} thẻ H1`);
  for (const [k, v] of [["title", title], ["description", description]]) {
    if (seen[k].has(v)) errors.push(`${p}: trùng ${k} với ${seen[k].get(v)}`);
    seen[k].set(v, p);
  }
  if (title.length > 75) warnings.push(`${p}: tiêu đề ${title.length} ký tự`);
  if (description.length > 175) warnings.push(`${p}: mô tả ${description.length} ký tự`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      errors.push(`${p}: dữ liệu có cấu trúc hỏng`);
    }
  }
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) errors.push(`${p}: ảnh thiếu mô tả alt`);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    const [url] = decode(m[1]).split("#");
    if (!url.startsWith("/_next") && !links.has(url)) links.set(url, p);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) errors.push(`${p}: neo #${m[1]} không có`);
}

const pool = async (items, fn, size = 6) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
};
await pool(pages, inspect);
await pool([...links].filter(([u]) => !pages.has(u)), async ([u, from]) => {
  const res = await fetch(base + u);
  if (res.status !== 200) errors.push(`${from}: liên kết hỏng ${u} (HTTP ${res.status})`);
  else if ((res.headers.get("content-type") ?? "").includes("html")) warnings.push(`${u}: trang chưa có trong sitemap`);
});

warnings.forEach((w) => console.log(`! ${w}`));
errors.forEach((e) => console.log(`✗ ${e}`));
console.log(`\nĐã soi ${pages.size} trang, ${links.size} liên kết trên ${base}: ${errors.length} lỗi, ${warnings.length} cảnh báo.`);
process.exit(errors.length ? 1 : 0);
