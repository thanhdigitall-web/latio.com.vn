import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { COMPANY_INFO } from "@/data/corporate";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://latio.com.vn"),
  other: { "facebook-domain-verification": "scncolwp4ofxgmgyfsm45tot4a7ru9" },
  title: {
    default: "LATIO | Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & AI",
    template: "%s | LATIO",
  },
  description:
    "Công ty TNHH Truyền thông và Công nghệ LATIO (latio.com.vn) — Hệ sinh thái đa dịch vụ gồm LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media và LATIO Branding đồng hành tăng trưởng cùng doanh nghiệp.",
  keywords: [
    "LATIO",
    "Công ty LATIO",
    "latio.com.vn",
    "latio.vn",
    "LATIO Academy",
    "LATIO Event",
    "LATIO Tech AI",
    "Digital Marketing Đà Nẵng",
    "Tổ chức sự kiện Đà Nẵng",
    "AI Marketing Việt Nam",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Công ty LATIO",
    title: "LATIO | Hệ sinh thái Đa dịch vụ Truyền thông, Công nghệ & AI",
    description:
      "Hệ sinh thái 6 đơn vị dịch vụ của Công ty LATIO: LATIO Agency (latio.vn), LATIO Academy, LATIO Event, LATIO Tech & AI, LATIO Media & Studio, LATIO Branding & Design.",
    images: [
      {
        url: "/images/og-latio.jpg",
        width: 1200,
        height: 630,
        alt: "Công ty LATIO — Hệ sinh thái Đa dịch vụ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-latio.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.companyName,
    legalName: COMPANY_INFO.legalName,
    url: "https://latio.com.vn",
    email: COMPANY_INFO.email,
    telephone: "+84-868-651-224",
    address: {
      "@type": "PostalAddress",
      streetAddress: "86 Đoàn Văn Cừ, Phường Hòa Khánh",
      addressLocality: "Đà Nẵng",
      addressCountry: "VN",
    },
    subOrganization: [
      {
        "@type": "Organization",
        name: "LATIO Agency",
        url: "https://latio.vn",
      },
      {
        "@type": "EducationalOrganization",
        name: "LATIO Academy",
        url: "https://latioacademy.com",
      },
      {
        "@type": "Organization",
        name: "LATIO Event",
        url: "https://latio.com.vn/he-sinh-thai/latio-event",
      },
      {
        "@type": "Organization",
        name: "LATIO Tech & AI",
        url: "https://latio.com.vn/he-sinh-thai/latio-tech-ai",
      },
      {
        "@type": "Organization",
        name: "LATIO Media & Studio",
        url: "https://latio.com.vn/he-sinh-thai/latio-media",
      },
      {
        "@type": "Organization",
        name: "LATIO Branding & Design",
        url: "https://latio.com.vn/he-sinh-thai/latio-branding",
      },
    ],
  };

  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F6F6F3] text-[#111317] antialiased selection:bg-[#0057FF] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
