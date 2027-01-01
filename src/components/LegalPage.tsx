import { PageHeroShell } from "@/components/MotionPrimitives";
import { COMPANY_INFO } from "@/data/corporate";

export interface LegalSection {
  title: string;
  body: (string | string[])[];
}

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <article>
      <PageHeroShell title={title} description={intro} />
      <div className="bg-white py-12 sm:py-16">
        <div className="blog-prose mx-auto max-w-3xl px-4 sm:px-6">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2>
                {i + 1}. {s.title}
              </h2>
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="mt-4">
                    {b.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={j} className="mt-4">
                    {b}
                  </p>
                )
              )}
            </section>
          ))}
          <hr />
          <p>
            <strong>{COMPANY_INFO.legalName}</strong>. Mã số thuế: {COMPANY_INFO.taxId}. Địa chỉ:{" "}
            {COMPANY_INFO.headquarters}. Hotline: {COMPANY_INFO.hotlines[0]}. Email: {COMPANY_INFO.email}.
          </p>
          <p>Cập nhật lần cuối: {updated}.</p>
        </div>
      </div>
    </article>
  );
}
