import type { Metadata } from "next";

export const SITE_URL = "https://latio.com.vn";
export const SITE_NAME = "Công ty LATIO";
export const DEFAULT_OG_IMAGE = "/images/og-latio.jpg";

interface PageMetaInput {
  title: string;
  description: string;
  /** Đường dẫn trang, ví dụ "/du-an/mayy-rooftop-da-nang". Trang chủ là "/". */
  path: string;
  /** Ảnh chia sẻ riêng của trang (Facebook, Zalo, LinkedIn...). */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /** Tiêu đề tuyệt đối, không gắn hậu tố "| LATIO". */
  absoluteTitle?: boolean;
}

/**
 * Metadata chuẩn cho từng trang: canonical, Open Graph và Twitter card
 * đều trỏ đúng về chính trang đó (không dùng chung URL trang chủ).
 */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  // Chỉ khai báo kích thước cho ảnh chia sẻ mặc định (biết chắc 1200x630)
  const images = [
    image === DEFAULT_OG_IMAGE
      ? { url: image, width: 1200, height: 630, alt: imageAlt || title }
      : { url: image, alt: imageAlt || title },
  ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "vi_VN",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
