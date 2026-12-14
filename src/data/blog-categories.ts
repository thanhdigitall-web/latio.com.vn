export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
  /** Ngày trong tuần đăng chuyên mục này (0 = Chủ nhật ... 6 = Thứ 7) */
  weekday: number;
  /** Đơn vị trong hệ sinh thái LATIO liên quan, dùng để gắn liên kết nội bộ */
  division: { name: string; href: string };
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "marketing-thuc-chien",
    name: "Marketing thực chiến",
    description:
      "Quy trình, con số và bài học triển khai marketing cho doanh nghiệp vừa và nhỏ: quảng cáo, fanpage, phễu khách hàng, đo lường chuyển đổi.",
    weekday: 1,
    division: { name: "LATIO Agency", href: "/he-sinh-thai/latio-agency" },
  },
  {
    slug: "ai-tu-dong-hoa",
    name: "AI & Tự động hóa",
    description:
      "Ứng dụng AI và tự động hóa vào marketing, bán hàng, vận hành: công cụ, quy trình, cách đo hiệu quả và những sai lầm cần tránh.",
    weekday: 2,
    division: { name: "LATIO Tech & AI", href: "/he-sinh-thai/latio-tech-ai" },
  },
  {
    slug: "thuong-hieu-thiet-ke",
    name: "Thương hiệu & Thiết kế",
    description:
      "Định vị, nhận diện, thiết kế và cách giữ một thương hiệu nhất quán trên mọi điểm chạm.",
    weekday: 3,
    division: { name: "LATIO Branding & Design", href: "/he-sinh-thai/latio-branding" },
  },
  {
    slug: "video-media",
    name: "Video & Media",
    description:
      "Sản xuất video ngắn, hình ảnh, kịch bản và cách xây kho nội dung hình ảnh phục vụ bán hàng.",
    weekday: 4,
    division: { name: "LATIO Media & Studio", href: "/he-sinh-thai/latio-media" },
  },
  {
    slug: "su-kien-trai-nghiem",
    name: "Sự kiện & Trải nghiệm",
    description:
      "Tổ chức sự kiện, khai trương, activation và cách biến một sự kiện thành tài sản truyền thông dài hạn.",
    weekday: 5,
    division: { name: "LATIO Event", href: "/he-sinh-thai/latio-event" },
  },
  {
    slug: "kinh-doanh-mien-trung",
    name: "Kinh doanh miền Trung",
    description:
      "Góc nhìn thị trường Đà Nẵng, Huế, Hội An: hành vi khách hàng, mùa vụ du lịch, đặc thù từng ngành và cơ hội tăng trưởng.",
    weekday: 6,
    division: { name: "LATIO Agency", href: "/he-sinh-thai/latio-agency" },
  },
  {
    slug: "dao-tao-nghe-nghiep",
    name: "Đào tạo & Nghề nghiệp",
    description:
      "Kỹ năng, lộ trình và tư duy nghề cho người làm marketing, chủ doanh nghiệp và đội ngũ nội bộ.",
    weekday: 0,
    division: { name: "LATIO Academy", href: "/he-sinh-thai/latio-academy" },
  },
];

export function getCategory(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}
