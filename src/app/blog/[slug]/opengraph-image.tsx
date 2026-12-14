import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";
import { getAllPosts, getPost } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Blog LATIO";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

const fontDir = path.join(process.cwd(), "src", "assets", "fonts");
function font(file: string) {
  return fs.readFileSync(path.join(fontDir, file));
}

const ACCENTS: Record<string, string> = {
  "marketing-thuc-chien": "#0057FF",
  "ai-tu-dong-hoa": "#7C3AED",
  "thuong-hieu-thiet-ke": "#E11D48",
  "video-media": "#F59E0B",
  "su-kien-trai-nghiem": "#10B981",
  "kinh-doanh-mien-trung": "#0EA5E9",
  "dao-tao-nghe-nghiep": "#F97316",
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Blog LATIO";
  const category = post?.category.name ?? "Blog";
  const accent = ACCENTS[post?.category.slug ?? ""] ?? "#0057FF";
  const logo = `data:image/png;base64,${fs
    .readFileSync(path.join(process.cwd(), "public", "images", "latio-logo-mark.png"))
    .toString("base64")}`;
  const fontSize = title.length > 90 ? 50 : title.length > 65 ? 58 : 66;

  const fonts = [
    { name: "BVP", data: font("be-vietnam-pro-700.ttf"), weight: 700 as const, style: "normal" as const },
    { name: "BVP", data: font("be-vietnam-pro-800.ttf"), weight: 800 as const, style: "normal" as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0B0D12",
          backgroundImage: `radial-gradient(circle at 88% 12%, ${accent}66 0%, transparent 42%), radial-gradient(circle at 0% 100%, #0057FF40 0%, transparent 45%)`,
          fontFamily: "BVP",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={logo} width={56} height={56} style={{ borderRadius: 12, background: "white", padding: 6 }} />
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: 2 }}>LATIO</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 999,
              background: accent,
            }}
          >
            {category}
          </div>
        </div>
        <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.18, letterSpacing: -1, maxWidth: 1050 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, fontWeight: 700, color: "#A7B0C0" }}>
          <div style={{ display: "flex" }}>latio.com.vn/blog</div>
          <div style={{ display: "flex", width: 160, height: 6, borderRadius: 3, background: accent }} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
