import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { BLOG_CATEGORIES, getCategory } from "@/data/blog-categories";
import { PageHeroShell } from "@/components/MotionPrimitives";
import { BlogCard, CategoryChips } from "@/components/BlogCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Không tìm thấy chuyên mục" };
  return pageMeta({
    title: `${cat.name} - Blog LATIO`,
    description: cat.description,
    path: `/blog/chuyen-muc/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const posts = getAllPosts().filter((p) => p.category.slug === cat.slug);

  return (
    <div>
      <PageHeroShell eyebrow="Blog LATIO · Chuyên mục" title={cat.name} description={cat.description} />
      <section className="bg-[#F6F6F3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CategoryChips active={cat.slug} />
          {posts.length ? (
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-[#555B66]">
              Chuyên mục đang được cập nhật. Xem thêm về{" "}
              <Link className="font-bold text-[#0057FF]" href={cat.division.href}>
                {cat.division.name}
              </Link>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
