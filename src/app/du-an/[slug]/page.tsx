import type { Metadata } from "next";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { breadcrumb, JsonLd, ORG_ID } from "@/lib/schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/corporate";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { Reveal } from "@/components/MotionPrimitives";
import { StudioBackground } from "@/components/StudioBackground";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return { title: "Không tìm thấy dự án" };

  return pageMeta({
    title: `${project.client}: ${project.scopeLabel.split(" • ")[0]}`,
    description: project.summary,
    path: `/du-an/${project.slug}`,
    image: project.image,
    imageAlt: project.title,
    type: "article",
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  // Ưu tiên dự án cùng ngành, rồi mới đến dự án khác
  const otherProjects = CASE_STUDIES.filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.industry === project.industry) - Number(a.industry === project.industry))
    .slice(0, 3);

  return (
    <div className="bg-[#F6F6F3]">
      <JsonLd
        data={[
          breadcrumb([
            { name: "Dự án", path: "/du-an" },
            { name: project.client, path: `/du-an/${project.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.summary,
            url: `${SITE_URL}/du-an/${project.slug}`,
            image: new URL(project.image, SITE_URL).href,
            creator: { "@id": ORG_ID },
            about: { "@type": "Organization", name: project.client },
            locationCreated: project.location,
            inLanguage: "vi-VN",
          },
        ]}
      />
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#E2E4E9] bg-studio-canvas py-12 sm:py-16">
        <StudioBackground variant="light" interactive />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/du-an"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#555B66] transition-colors hover:text-[#0057FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại Danh sách Dự án
          </Link>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                {project.clientLogo && (
                  <img
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                    src={project.clientLogo}
                    alt={project.client}
                    className="h-11 w-11 rounded-xl border border-[#E2E4E9] bg-white object-contain p-1"
                  />
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                    {project.client}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {project.industry} • {project.location} • {project.year}
                  </p>
                </div>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#111317] sm:text-4xl lg:text-[2.9rem]">
                {project.title}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#6B7280]">
                Bộ phận phối hợp
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 lg:justify-end">
                {project.divisionNames.map((name, idx) => (
                  <Link
                    key={name}
                    href={`/he-sinh-thai/${project.divisionSlugs[idx]}`}
                    className="rounded-md border border-[#D8DBE2] bg-white px-3 py-1 text-xs font-bold text-[#111317] transition-colors hover:border-[#0057FF] hover:text-[#0057FF]"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Interactive Full-Resolution Showcase Board */}
          <Reveal>
            <ProjectLightbox
              src={project.image}
              alt={project.title}
              caption={`${project.client} - ${project.scopeLabel}`}
            />
          </Reveal>

          {project.results && (
            <section aria-labelledby="ket-qua" className="mt-8 rounded-2xl bg-[#0057FF] p-6 text-white sm:p-9">
              <h2 id="ket-qua" className="font-display text-xl font-extrabold">
                Kết quả {project.resultPeriod && <span className="font-semibold text-white/85">({project.resultPeriod})</span>}
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
                {project.results.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1.5 text-sm leading-snug text-white/85">{r.label}</dt>
                    <dd className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">{r.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/25 pt-4 text-sm text-white/85">
                <span>Nguồn: {project.resultSource}</span>
                {project.caseUrl && (
                  <a href={project.caseUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-bold text-white underline underline-offset-4">
                    Số liệu chi tiết trên latio.vn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </p>
            </section>
          )}

          {/* Editorial Breakdown */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <Reveal className="rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                  01 / Bối cảnh & Yêu cầu
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#374151]">
                  {project.challenge}
                </p>

                <div className="my-7 h-px bg-[#E2E4E9]" />

                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                  02 / Giải pháp Triển khai từ LATIO
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#374151]">
                  {project.solution}
                </p>
              </Reveal>

              <Reveal
                delay={0.08}
                className="rounded-2xl border border-[#E2E4E9] bg-white p-7 sm:p-9"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0057FF]">
                  03 / Hạng mục Thực hiện
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#F0F1F4] bg-[#F6F6F3] p-4 text-sm font-medium text-[#111317]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {project.gallery && (
                <section aria-labelledby="hinh-anh">
                  <h2 id="hinh-anh" className="font-display text-2xl font-extrabold text-[#111317]">
                    Hình ảnh thực tế
                  </h2>
                  <div className="mt-5 space-y-6">
                    {project.gallery.map((g) => (
                      <figure key={g.src} className="overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white">
                        <img src={g.src} alt={`${g.caption} - ${project.client}`} loading="lazy" decoding="async" className="w-full" />
                        <figcaption className="px-5 py-3.5 text-sm font-medium text-[#555B66]">{g.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar Meta & CTA */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E4E9] bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Thông tin Dự án
                </p>
                <dl className="mt-4 divide-y divide-[#F0F1F4] text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#6B7280]">Khách hàng</dt>
                    <dd className="text-right font-semibold text-[#111317]">
                      {project.client}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#6B7280]">Lĩnh vực</dt>
                    <dd className="text-right font-semibold text-[#111317]">
                      {project.industry}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#6B7280]">Địa điểm</dt>
                    <dd className="inline-flex items-center gap-1 font-semibold text-[#111317]">
                      <MapPin className="h-3.5 w-3.5 text-[#0057FF]" />
                      {project.location}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="shrink-0 whitespace-nowrap text-[#6B7280]">
                      Phạm vi
                    </dt>
                    <dd className="text-right font-semibold text-[#111317]">
                      {project.scopeLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-[#111317] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                  Triển khai dự án tương tự
                </p>
                <h2 className="mt-2 font-display text-xl font-extrabold">
                  Cần giải pháp phù hợp cho thương hiệu của bạn?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                  Kết nối với đội ngũ LATIO để nhận tư vấn và đề xuất kế hoạch
                  cụ thể theo mục tiêu kinh doanh của bạn.
                </p>
                <Link
                  href="/lien-he"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D6BFF]"
                >
                  Đặt lịch trao đổi
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          <div className="mt-18 border-t border-[#E2E4E9] pt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#111317]">
                Các dự án khác
              </h2>
              <Link
                href="/du-an"
                className="text-sm font-bold text-[#0057FF] hover:underline"
              >
                Xem tất cả ({CASE_STUDIES.length})
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/du-an/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white transition-all hover:-translate-y-1 hover:border-[#0057FF]/50 hover:shadow-lg"
                >
                  <div className="border-b border-[#E2E4E9] bg-[#F6F6F3] p-2.5">
                    <img
                  loading="lazy"
                  decoding="async"
                      src={item.image}
                      alt={item.title}
                      className="aspect-[16/9] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#0057FF]">
                      {item.client}
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 font-display text-base font-bold text-[#111317] group-hover:text-[#0057FF]">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#555B66] group-hover:text-[#111317]">
                      Xem chi tiết
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
