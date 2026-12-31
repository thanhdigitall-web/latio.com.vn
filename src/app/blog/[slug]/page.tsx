import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, RefreshCw, User } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { formatDateVi, getAllPosts, getPost, getRelatedPosts } from "@/lib/blog";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { BlogCard } from "@/components/BlogCard";
import { COMPANY_INFO } from "@/data/corporate";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };
  const meta = pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
  });
  return {
    ...meta,
    keywords: [...new Set([post.keyword, ...post.tags].filter(Boolean))],
    authors: [{ name: post.author }],
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      section: post.category.name,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = getRelatedPosts(post);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${post.coverImage}`,
      datePublished: `${post.date}T08:00:00+07:00`,
      dateModified: `${post.updated}T08:00:00+07:00`,
      inLanguage: "vi-VN",
      wordCount: post.wordCount,
      articleSection: post.category.name,
      keywords: [...new Set([post.keyword, ...post.tags].filter(Boolean))].join(", "),
      abstract: post.tldr.join(" "),
      author: {
        "@type": "Person",
        name: post.author,
        jobTitle: "CEO & Giám đốc Marketing, Công ty LATIO",
        url: `${SITE_URL}/ve-latio`,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_INFO.companyName,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/latio-logo-mark.png` },
      },
      citation: post.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        {
          "@type": "ListItem",
          position: 3,
          name: post.category.name,
          item: `${SITE_URL}/blog/chuyen-muc/${post.category.slug}`,
        },
        { "@type": "ListItem", position: 4, name: post.title, item: url },
      ],
    },
    ...(post.faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroShell title={post.title}>
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#555B66]">
            <Link href="/blog" className="inline-flex items-center gap-1.5 hover:text-[#0057FF]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Blog
            </Link>
            <span>/</span>
            <Link href={`/blog/chuyen-muc/${post.category.slug}`} className="text-[#0057FF] hover:underline">
              {post.category.name}
            </Link>
          </nav>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#111317] sm:text-[2.6rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#555B66]">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#0057FF]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#0057FF]" />
              <time dateTime={post.date}>{formatDateVi(post.date)}</time>
            </span>
            {post.updated !== post.date && (
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-[#0057FF]" />
                Cập nhật <time dateTime={post.updated}>{formatDateVi(post.updated)}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0057FF]" />
              {post.readingMinutes} phút đọc
            </span>
          </div>
        </div>
      </PageHeroShell>

      <div className="bg-[#F6F6F3] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white p-2.5 shadow-sm">
            <img
              loading="eager"
              fetchPriority="high"
              decoding="async"
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={630}
              className="aspect-[1200/630] w-full rounded-xl object-cover"
            />
          </div>

          {post.tldr.length > 0 && (
            <aside className="mt-8 rounded-2xl border-l-4 border-[#0057FF] bg-[#EEF4FF] p-6 sm:p-8" aria-label="Tóm tắt nhanh">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">Tóm tắt nhanh</p>
              <ul className="mt-4 space-y-2.5 text-[0.975rem] leading-relaxed text-[#111317]">
                {post.tldr.map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#0057FF]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {post.toc.length > 2 && (
            <nav className="mt-8 rounded-2xl border border-[#E2E4E9] bg-white p-6 sm:p-8" aria-label="Mục lục">
              <p className="font-display text-base font-extrabold text-[#111317]">Mục lục</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#374151] marker:font-bold marker:text-[#0057FF]">
                {post.toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="hover:text-[#0057FF]">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className="blog-prose mt-8 rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-10"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {post.faq.length > 0 && (
            <section className="mt-8 rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-10" aria-labelledby="faq">
              <h2 id="faq" className="font-display text-2xl font-extrabold text-[#111317]">
                Câu hỏi thường gặp
              </h2>
              <div className="mt-6 divide-y divide-[#E2E4E9]">
                {post.faq.map((f, i) => (
                  <details key={i} className="group py-4" open={i === 0}>
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-[#111317] marker:hidden group-open:text-[#0057FF]">
                      {f.q}
                    </summary>
                    <p className="mt-3 text-[0.975rem] leading-relaxed text-[#374151]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {post.sources.length > 0 && (
            <section className="mt-8 rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-8">
              <h2 className="font-display text-lg font-extrabold text-[#111317]">Nguồn tham khảo</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#374151]">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className="text-[#0057FF] hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:flex-row sm:items-center">
            <img src="/images/latio-logo-mark.png" alt="LATIO" width={64} height={64} className="h-16 w-16 rounded-xl bg-[#F6F6F3] p-2" />
            <div>
              <p className="font-display text-base font-extrabold text-[#111317]">{post.author}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#555B66]">
                CEO & Giám đốc Marketing Công ty LATIO. Từ 2020 đã đồng hành cùng hơn 300 fanpage và hơn 100
                doanh nghiệp tại Đà Nẵng, Huế, Hội An trong marketing, thương hiệu, media và ứng dụng AI.
              </p>
            </div>
          </section>

          <div className="mt-10 rounded-2xl bg-[#111317] p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">{post.category.division.name}</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Muốn áp dụng ngay cho doanh nghiệp của bạn?</h2>
            <p className="mt-2 text-sm text-neutral-300">
              Trả lời 8 câu hỏi để biết phần đang nghẽn và ba việc nên làm trước. Xem kết quả ngay, không
              cần để lại số.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/chan-doan"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0057FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#1D6BFF]"
              >
                Chẩn đoán trong 2 phút
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={post.category.division.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-bold text-white hover:border-white"
              >
                Xem {post.category.division.name}
              </Link>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-14 border-t border-[#E2E4E9] pt-10">
              <h2 className="font-display text-xl font-extrabold text-[#111317]">Bài viết liên quan</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
