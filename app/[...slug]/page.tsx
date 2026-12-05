import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Construction } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { findLabelForPath } from "@/lib/navigation";

type Props = { params: Promise<{ slug: string[] }> };

/**
 * Placeholder for nav/footer routes that don't have a dedicated page yet.
 * To build a real page: create app/<route>/page.tsx with components in components/<route>/.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: findLabelForPath("/" + slug.join("/")) ?? "Page" };
}

const ALIAS_REDIRECTS: Record<string, string> = {
  "/cart": "/shopping-cart",
  "/login": "/sign-in",
  "/signin": "/sign-in",
};

const CANONICAL_ROUTES = [
  "/about-us",
  "/account-settings",
  "/bulk-search",
  "/contacts-verification",
  "/domain-search",
  "/domain-workspace",
  "/find-domain-dashboard",
  "/help-support-dashboard",
  "/ideas-searched",
  "/lookup",
  "/name-ideas",
  "/premium-domains",
  "/pricing",
  "/shopping-cart",
  "/sign-in",
  "/websites-email-dashboard",
];

function resolveRedirectTarget(slug: string[]): string | null {
  const raw = "/" + slug.join("/");
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    /* keep raw if malformed */
  }
  const normalized = decoded.trim().toLowerCase().replace(/\s+/g, "-");
  if (ALIAS_REDIRECTS[normalized]) {
    return ALIAS_REDIRECTS[normalized];
  }
  if (CANONICAL_ROUTES.includes(normalized) && raw !== normalized) {
    return normalized;
  }
  return null;
}

export default async function PlaceholderPage({ params }: Props) {
  const { slug } = await params;
  const redirectTarget = resolveRedirectTarget(slug);
  if (redirectTarget) {
    redirect(redirectTarget);
  }
  const fullPath = "/" + slug.join("/");
  const label = findLabelForPath(fullPath);
  if (!label) notFound();

  return (
    <>
      <PageHero eyebrow="Coming soon" crumbs={[{ label }]} title={label} description="We're putting the finishing touches on this page. Check back soon." />
      <section className="bg-white py-20">
        <div className="container-x flex flex-col items-center text-center">
          <Construction className="h-14 w-14 text-brand-500" />
          <p className="mt-4 max-w-md text-slate-600">In the meantime, you can search for a domain or explore our pricing.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-6 py-3 font-semibold text-white transition hover:bg-brand-600">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            <Link href="/pricing" className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-ink-900">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
