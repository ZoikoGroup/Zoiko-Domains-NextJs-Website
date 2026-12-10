import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export type LegalSection = {
  id: string;
  heading: string;
  body: string[];
};

export type LegalDocProps = {
  title: string;
  description: string;
  effectiveDate: string;
  sections: LegalSection[];
  relatedLinks?: { label: string; href: string }[];
};

/** Reusable structured layout for Legal Center policy pages. */
export default function LegalDocPage({
  title,
  description,
  effectiveDate,
  sections,
  relatedLinks = [
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Domain Registration Agreement", href: "/legal/registration" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Renewal & Expiration Policy", href: "/legal/renewals" },
    { label: "Transfer Policy", href: "/legal/transfers" },
    { label: "Refund Policy", href: "/legal/refunds" },
  ],
}: LegalDocProps) {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        crumbs={[{ label: "Legal", href: "/legal" }, { label: title }]}
        title={title}
        description={description}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/70 px-4 py-1.5 text-xs font-medium text-slate-200">
          <FileText className="h-3.5 w-3.5 text-brand-400" />
          Effective date: {effectiveDate}
        </span>
      </PageHero>

      <section className="bg-white py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">On this page</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-slate-700 hover:text-brand-600">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Related policies</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex items-center gap-1 text-slate-700 hover:text-brand-600">
                      {link.label} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-10">
            {sections.map((s) => (
              <article key={s.id} id={s.id} className="scroll-mt-24 border-b border-slate-100 pb-8 last:border-b-0">
                <h2 className="text-xl font-bold text-ink-900">{s.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {s.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
