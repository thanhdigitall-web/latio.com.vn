import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { formatDateVi, type BlogPost } from "@/lib/blog";
import { BLOG_CATEGORIES } from "@/data/blog-categories";

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-all hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-lg ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      <div className={`border-b border-[#E2E4E9] bg-[#F6F6F3] p-2.5 ${featured ? "lg:w-3/5 lg:border-b-0 lg:border-r" : ""}`}>
        <img
          loading={featured ? "eager" : "lazy"}
          decoding="async"
          src={post.coverImage}
          alt={post.title}
          width={1200}
          height={630}
          className="aspect-[1200/630] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
          <span className="font-bold text-[#0057FF]">{post.category.name}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={post.date}>{formatDateVi(post.date)}</time>
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingMinutes} phút đọc
          </span>
        </div>
        <h2
          className={`mt-3 font-display font-extrabold leading-snug text-[#111317] transition-colors group-hover:text-[#0057FF] ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {post.title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#555B66]">{post.description}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#111317] group-hover:text-[#0057FF]">
          Đọc bài viết
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function CategoryChips({ active }: { active?: string }) {
  const base =
    "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors";
  const on = "border-[#0057FF] bg-[#0057FF] text-white";
  const off = "border-[#E2E4E9] bg-white text-[#374151] hover:border-[#0057FF] hover:text-[#0057FF]";
  return (
    <nav aria-label="Chuyên mục blog" className="flex gap-2 overflow-x-auto pb-1">
      <Link href="/blog" className={`${base} ${!active ? on : off}`}>
        Tất cả
      </Link>
      {BLOG_CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/blog/chuyen-muc/${c.slug}`}
          className={`${base} ${active === c.slug ? on : off}`}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
