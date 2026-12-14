import type { Metadata } from "next";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { BlogCard, CategoryChips } from "@/components/BlogCard";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Blog LATIO - Marketing, AI, Thương hiệu & Kinh doanh miền Trung",
    description:
      "Blog của Công ty LATIO: mỗi ngày một bài thực chiến về marketing, AI, thương hiệu, video, sự kiện và kinh doanh tại Đà Nẵng - Huế - Hội An.",
    path: "/blog",
  }),
  alternates: {
    canonical: `${SITE_URL}/blog`,
    types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` },
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [latest, ...rest] = posts;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog LATIO",
    url: `${SITE_URL}/blog`,
    inLanguage: "vi-VN",
    publisher: { "@type": "Organization", name: "Công ty LATIO", url: SITE_URL },
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.date,
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroShell
        eyebrow="Blog LATIO"
        title={
          <>
            Mỗi ngày một bài <span className="text-[#0057FF]">thực chiến</span>
          </>
        }
        description="Kiến thức đã kiểm chứng qua dự án thật về marketing, AI, thương hiệu, video, sự kiện và thị trường miền Trung - viết cho chủ doanh nghiệp và người làm nghề."
      />
      <section className="bg-[#F6F6F3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CategoryChips />
          {latest ? (
            <>
              <div className="mt-8">
                <BlogCard post={latest} featured />
              </div>
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </>
          ) : (
            <p className="mt-10 text-[#555B66]">Bài viết đầu tiên sẽ sớm lên sóng.</p>
          )}
        </div>
      </section>
    </div>
  );
}
