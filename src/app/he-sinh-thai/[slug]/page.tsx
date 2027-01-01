import type { Metadata } from "next";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { breadcrumb, JsonLd, ORG_ID } from "@/lib/schema";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/components/BlogCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
} from "lucide-react";
import { DIVISIONS, getDivisionBySlug } from "@/data/ecosystem";
import { CASE_STUDIES } from "@/data/corporate";
import { ContactForm } from "@/components/ContactForm";
import { PageHeroShell, Reveal } from "@/components/MotionPrimitives";

interface DivisionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DIVISIONS.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({
  params,
}: DivisionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    return { title: "Không tìm thấy mảng dịch vụ" };
  }

  return pageMeta({
    title: `${division.name} (${division.domainLabel})`,
    description: division.summary,
    path: `/he-sinh-thai/${division.slug}`,
    image: division.image?.endsWith(".svg") ? undefined : division.image,
  });
}

export default async function DivisionDetailPage({ params }: DivisionPageProps) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  const relatedProjects = CASE_STUDIES.filter((project) =>
    project.divisionSlugs.includes(division.slug)
  );
  const otherDivisions = DIVISIONS.filter((d) => d.slug !== division.slug);

  const path = `/he-sinh-thai/${division.slug}`;
  const posts = getAllPosts()
    .filter((post) => post.category.division.href === path)
    .slice(0, 3);

  return (
    <div>
      <JsonLd
        data={[
          breadcrumb([
            { name: "Hệ sinh thái", path: "/he-sinh-thai" },
            { name: division.name, path },
          ]),
          ...division.services.map((service) => ({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: division.category,
            provider: { "@id": ORG_ID },
            areaServed: ["Đà Nẵng", "Huế", "Hội An", "Việt Nam"],
            url: `${SITE_URL}${path}`,
          })),
        ]}
      />
      <PageHeroShell title={division.name}>
        <Link
          href="/he-sinh-thai"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#555B66] transition-colors hover:text-[#0057FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Hệ sinh thái Công ty LATIO
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded bg-[#111317] px-2.5 py-1 font-display text-xs font-bold text-white">
                {division.code}
              </span>
              <span className="rounded bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-[#0057FF]">
                {division.domainLabel}
              </span>
              <span className="text-xs font-semibold text-[#6B7280]">
                {division.category}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#111317] sm:text-5xl">
              {division.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#0057FF]">
              {division.tagline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#555B66]">
              {division.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#tu-van-don-vi"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111317] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0057FF]"
              >
                Đăng ký tư vấn {division.name}
                <ArrowRight className="h-4 w-4" />
              </a>
              {division.externalUrl && (
                <a
                  href={division.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4D7DF] bg-white px-6 py-3.5 text-sm font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
                >
                  Truy cập {division.domainLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white p-2.5 shadow-lg shadow-black/[0.04]">
              <img
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                src={division.image}
                alt={division.name}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <div className="flex items-center justify-between px-2 pb-1 pt-3 text-xs">
                <span className="font-bold text-[#111317]">
                  {division.category}
                </span>
                <span className="text-[#6B7280]">{division.domainLabel}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </PageHeroShell>

      {/* Core Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
              Danh mục Dịch vụ Chuyên sâu
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#111317] sm:text-4xl">
              Giải pháp cốt lõi tại {division.name}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {division.services.map((service, idx) => (
              <Reveal
                key={service.title}
                delay={idx * 0.05}
                className="flex flex-col rounded-2xl border border-[#E2E4E9] bg-[#F9F9F7] p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#111317] font-display text-xs font-extrabold text-white">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#111317]">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#555B66]">
                  {service.description}
                </p>
                <div className="mt-6 border-t border-[#E2E4E9] pt-5">
                  <p className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#6B7280]">
                    Hạng mục bàn giao
                  </p>
                  <ul className="mt-3 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-semibold text-[#111317]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Client & Synergy */}
      <section className="border-y border-[#E2E4E9] bg-[#F6F6F3] py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2E4E9] bg-white p-8 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0057FF]">
                Phù hợp nhất với
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#111317]">
                Doanh nghiệp nào nên chọn {division.name}?
              </h3>
              <ul className="mt-6 space-y-4">
                {division.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#374151]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#111317] p-8 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                  Lợi thế Hệ sinh thái Công ty LATIO
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold">
                  Phối hợp Liên bộ phận
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                  {division.synergyNote}
                </p>
              </div>
              <Link
                href="/he-sinh-thai"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#60A5FA] hover:text-white"
              >
                <Layers className="h-4 w-4" />
                Khám phá 5 mảng dịch vụ còn lại
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="border-b border-[#E2E4E9] bg-white py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">
              Kiến thức từ {division.name}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Real Projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-white py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">
                Dự án thực tế có sự tham gia của {division.name}
              </h2>
              <Link
                href="/du-an"
                className="text-sm font-bold text-[#0057FF] hover:underline"
              >
                Xem tất cả dự án
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  href={`/du-an/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-all hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-lg"
                >
                  <div className="border-b border-[#E2E4E9] bg-[#F6F6F3] p-2.5">
                    <img
                  loading="lazy"
                  decoding="async"
                      src={project.image}
                      alt={project.title}
                      className="aspect-[16/9] w-full rounded-lg object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#0057FF]">
                      {project.client}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#111317] group-hover:text-[#0057FF]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#555B66]">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Consultation Form */}
      <section
        id="tu-van-don-vi"
        className="border-t border-[#E2E4E9] bg-[#F6F6F3] py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-10">
            <div className="mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0057FF]">
                Kết nối Trực tiếp
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111317] sm:text-3xl">
                Nhận tư vấn & báo giá từ {division.name}
              </h2>
              <p className="mt-2 text-sm text-[#555B66]">
                Bạn có thể chọn kết hợp thêm các mảng dịch vụ khác của Công ty
                LATIO ngay bên dưới.
              </p>
            </div>
            <ContactForm defaultDivision={division.slug} compact />
          </div>
        </div>
      </section>

      {/* Other Divisions */}
      <section className="border-t border-[#E2E4E9] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h3 className="font-display text-lg font-extrabold text-[#111317]">
            Các mảng dịch vụ khác của Công ty LATIO
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {otherDivisions.map((d) => (
              <Link
                key={d.id}
                href={`/he-sinh-thai/${d.slug}`}
                className="group rounded-xl border border-[#E2E4E9] bg-[#F9F9F7] p-4 transition-all hover:border-[#0057FF] hover:bg-white"
              >
                <span className="font-display text-xs font-extrabold text-[#0057FF]">
                  {d.code}
                </span>
                <p className="mt-1 font-display text-sm font-bold text-[#111317] group-hover:text-[#0057FF]">
                  {d.name}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-[#6B7280]">
                  {d.domainLabel}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
