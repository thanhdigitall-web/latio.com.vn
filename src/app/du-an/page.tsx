import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { PageHeroShell } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Dự án Thực hiện",
  description:
    "Tuyển tập các dự án thực tế do Công ty TNHH Truyền thông và Công nghệ LATIO triển khai trong lĩnh vực F&B, Du lịch, Giáo dục, Làm đẹp và Bán lẻ.",
  path: "/du-an",
});

export default function ProjectsPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="Hồ sơ Dự án Thực tế"
        title={
          <>
            Các Dự án <span className="text-[#0057FF]">Đã Triển khai</span>
          </>
        }
        description="Tuyển tập các sản phẩm và chiến dịch thực tế được đội ngũ LATIO trực tiếp thực hiện cho doanh nghiệp tại Đà Nẵng, Hội An, Huế và trên toàn quốc."
        rightSlot={
          <div className="rounded-2xl border border-[#E2E4E9] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Bạn đang tìm đối tác triển khai?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#111317]">
              Trao đổi mục tiêu cụ thể của thương hiệu để nhận đề xuất giải pháp
              và hồ sơ năng lực chi tiết theo đúng ngành hàng.
            </p>
            <Link
              href="/lien-he"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0057FF] hover:underline"
            >
              Gửi yêu cầu tư vấn
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        }
      />

      <section className="bg-[#F6F6F3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProjectsGrid />
        </div>
      </section>
    </div>
  );
}
