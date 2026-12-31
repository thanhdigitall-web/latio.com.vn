import { COMPANY_INFO } from "@/data/corporate";
import { DIVISIONS } from "@/data/ecosystem";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const ORG_ID = `${SITE_URL}/#organization`;

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Chặn chuỗi "</script>" trong dữ liệu làm vỡ trang
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Thực thể công ty, gắn trên mọi trang. Các schema khác trỏ về @id này. */
export function organizationGraph() {
  const { socials } = COMPANY_INFO;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: COMPANY_INFO.companyName,
        alternateName: ["LATIO", "LATIO Group", "LATIO Đà Nẵng"],
        legalName: COMPANY_INFO.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/images/latio-logo-mark.png`,
        image: `${SITE_URL}/images/og-latio.jpg`,
        description:
          "Công ty truyền thông và công nghệ tại Đà Nẵng, thành lập năm 2020, gồm sáu mảng: Agency, Academy, Event, Tech & AI, Media và Branding.",
        disambiguatingDescription:
          "Công ty truyền thông và công nghệ tại Đà Nẵng, Việt Nam. Không liên quan đến công ty bất động sản Latio tại Latvia.",
        foundingDate: String(COMPANY_INFO.foundedYear),
        founder: {
          "@type": "Person",
          "@id": `${SITE_URL}/#le-van-thanh`,
          name: COMPANY_INFO.founder,
          jobTitle: COMPANY_INFO.founderTitle,
          url: `${SITE_URL}/ve-latio`,
        },
        taxID: COMPANY_INFO.taxId,
        email: COMPANY_INFO.email,
        telephone: "+84868651224",
        address: {
          "@type": "PostalAddress",
          streetAddress: "86 Đoàn Văn Cừ",
          addressLocality: "Phường Hòa Khánh",
          addressRegion: "Đà Nẵng",
          addressCountry: "VN",
        },
        areaServed: ["Đà Nẵng", "Huế", "Hội An", "Việt Nam"],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: "+84868651224",
            email: COMPANY_INFO.email,
            availableLanguage: "vi",
          },
        ],
        sameAs: [
          socials.agency,
          socials.academy,
          socials.facebook,
          socials.instagram,
          socials.youtube,
          socials.tiktok,
        ],
        subOrganization: DIVISIONS.map((d) => ({
          "@type": d.id === "academy" ? "EducationalOrganization" : "Organization",
          "@id": `${SITE_URL}/he-sinh-thai/${d.slug}#organization`,
          name: d.name,
          url: d.externalUrl ?? `${SITE_URL}/he-sinh-thai/${d.slug}`,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "vi-VN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Trang chủ", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
