import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/corporate";
import { PageHeroShell, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMeta({
  title: "Tin tức & Góc nhìn Chuyên môn",
  description:
    "Thông tin mới nhất từ Công ty LATIO cùng các bài viết chuyên môn về Digital Marketing, SEO/GEO, Sự kiện và Xây dựng Thương hiệu.",
  path: "/tin-tuc",
});

export default function NewsPage() {
  return (
    <div>
      <PageHeroShell
        eyebrow="LATIO Newsroom"
        title={
          <>
            Tin tức Công ty &{" "}
            <span className="text-[#0057FF]">Góc nhìn Chuyên môn</span>
          </>
        }
        description="Cập nhật hoạt động mới nhất của hệ sinh thái Công ty LATIO cùng các bài chia sẻ thực chiến về Marketing, Sự kiện, Công nghệ và Thương hiệu."
      />

      <section className="bg-[#F6F6F3] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {NEWS_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-all hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-lg"
                >
                  <div className="border-b border-[#E2E4E9] bg-[#F6F6F3] p-2.5">
                    <img
                  loading="lazy"
                  decoding="async"
                      src={article.image}
                      alt={article.title}
                      className="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                      <span className="font-bold text-[#0057FF]">
                        {article.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-extrabold leading-snug text-[#111317] transition-colors group-hover:text-[#0057FF]">
                      {article.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#555B66]">
                      {article.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#111317] group-hover:text-[#0057FF]">
                      Đọc bài viết
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
