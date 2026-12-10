import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type WorkspaceRow = {
  id: string;
  primary: string;
  secondary?: string;
  status: string;
  meta?: string;
  href?: string;
};

export type AccountWorkspaceProps = {
  section: string;
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  primaryAction?: { label: string; href: string };
  summaryStats?: { label: string; value: string }[];
  rows: WorkspaceRow[];
  emptyMessage?: string;
};

/** Reusable authenticated workspace & detail table template for /account/* routes. */
export default function AccountWorkspacePage({
  section,
  title,
  subtitle,
  backHref = "/account",
  backLabel = "Back to Account",
  primaryAction,
  summaryStats,
  rows,
  emptyMessage = "No records found.",
}: AccountWorkspaceProps) {
  return (
    <div className="min-h-[70vh] bg-slate-50 py-10">
      <div className="container-x space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-600 uppercase hover:text-brand-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
            </Link>
            <p className="mt-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">{section}</p>
            <h1 className="mt-1 text-2xl font-extrabold text-ink-900 sm:text-3xl">{title}</h1>
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          </div>
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              {primaryAction.label} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {summaryStats && summaryStats.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-3">
            {summaryStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{stat.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-ink-900">{stat.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {rows.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">{emptyMessage}</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {rows.map((row) => (
                <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                  <div>
                    <p className="font-semibold text-ink-900">{row.primary}</p>
                    {row.secondary && <p className="mt-0.5 text-xs text-slate-500">{row.secondary}</p>}
                  </div>
                  <div className="flex items-center gap-4">
                    {row.meta && <span className="text-xs text-slate-500">{row.meta}</span>}
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {row.status}
                    </span>
                    {row.href && (
                      <Link
                        href={row.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Manage <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
