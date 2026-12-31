import type { Metadata } from "next";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { breadcrumb, JsonLd, ORG_ID } from "@/lib/schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/corporate";
import { PageHeroShell } from "@/components/MotionPrimitives";

interface NewsDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((item) => item.slug === slug);
  if (!article) return { title: "Không tìm thấy bài viết" };

  return pageMeta({
    title: article.title,
    description: article.excerpt,
    path: `/tin-tuc/${article.slug}`,
    image: article.image,
    type: "article",
  });
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = NEWS_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <article>
      <JsonLd
        data={[
          breadcrumb([
            { name: "Tin tức", path: "/tin-tuc" },
            { name: article.title, path: `/tin-tuc/${article.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: article.title,
            description: article.excerpt,
            image: `${SITE_URL}${article.image}`,
            datePublished: `${article.date.split("/").reverse().join("-")}T08:00:00+07:00`,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            mainEntityOfPage: `${SITE_URL}/tin-tuc/${article.slug}`,
            inLanguage: "vi-VN",
          },
        ]}
      />
      <PageHeroShell title={article.title}>
        <div className="mx-auto max-w-4xl">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#555B66] transition-colors hover:text-[#0057FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại Tin tức & Góc nhìn
          </Link>

          <div className="mt-6">
            <span className="inline-block rounded bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-[#0057FF]">
              {article.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#111317] sm:text-4xl">
              {article.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#0057FF]" />
                {article.author}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#0057FF]" />
                {article.date}
              </span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </PageHeroShell>

      <div className="bg-[#F6F6F3] py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white p-2.5 shadow-sm">
            <img
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
              src={article.image}
              alt={article.title}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-10">
            <div className="space-y-6 text-base leading-relaxed text-[#374151]">
              <p className="text-lg font-semibold leading-relaxed text-[#111317]">
                {article.excerpt}
              </p>
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-[#111317] p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Kết nối cùng đội ngũ Công ty LATIO
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Cần tư vấn giải pháp thực tế cho doanh nghiệp của bạn?
            </h2>
            <p className="mt-2 text-sm text-neutral-300">
              Trao đổi trực tiếp với các bộ phận chuyên môn tại LATIO Agency,
              Academy, Event, Tech và Media.
            </p>
            <Link
              href="/lien-he"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0057FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#1D6BFF]"
            >
              Đặt lịch trao đổi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 border-t border-[#E2E4E9] pt-10">
            <h3 className="font-display text-xl font-extrabold text-[#111317]">
              Bài viết liên quan
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {otherArticles.map((item) => (
                <Link
                  key={item.slug}
                  href={`/tin-tuc/${item.slug}`}
                  className="rounded-xl border border-[#E2E4E9] bg-white p-5 transition-all hover:border-[#0057FF]"
                >
                  <span className="text-[0.8125rem] font-bold text-[#0057FF]">
                    {item.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-[#111317] hover:text-[#0057FF]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#6B7280]">{item.date}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
