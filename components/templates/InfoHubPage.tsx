import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export type InfoCard = {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  badge?: string;
};

export type InfoHubProps = {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  highlights?: string[];
  cardsTitle?: string;
  cards: InfoCard[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

/** Reusable structured landing template for public overview, feature, and trust pages. */
export default function InfoHubPage({
  eyebrow,
  title,
  description,
  crumbs,
  highlights,
  cardsTitle,
  cards,
  primaryCta,
  secondaryCta,
}: InfoHubProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} crumbs={crumbs} title={title} description={description}>
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap justify-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-600"
              >
                {primaryCta.label} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-white"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x space-y-12">
          {highlights && highlights.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink-900">Key highlights</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            {cardsTitle && <h2 className="mb-6 text-2xl font-bold text-ink-900">{cardsTitle}</h2>}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-brand-300"
                >
                  <div>
                    {card.badge && (
                      <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                        {card.badge}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-ink-900">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
                  </div>
                  {card.href && (
                    <Link
                      href={card.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      {card.ctaLabel ?? "Learn more"} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
