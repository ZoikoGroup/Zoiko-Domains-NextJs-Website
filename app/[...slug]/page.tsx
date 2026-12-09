import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Construction } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  ecosystemLinks,
  findLabelForPath,
  footerGroups,
  legalLinks,
  mainNav,
} from "@/lib/navigation";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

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
  "/manage-dns-records": "/dns-management",
  "/track-a-transfer": "/track-transfer",
  "/track-transfer_sign_in": "/track-transfer-sign-in",
  "/track-transfer/sign-in": "/track-transfer-sign-in",
  "/website-and-hosting": "/website-hosting",
};

const CANONICAL_ROUTES = [
  "/about-us",
  "/account-security",
  "/account-settings",
  "/agencies-developers",
  "/bulk-search",
  "/business-email",
  "/contacts-verification",
  "/creators-professionals",
  "/dns-management",
  "/domain-faqs",
  "/domain-search",
  "/domain-workspace",
  "/enterprise",
  "/find-domain-dashboard",
  "/glossary",
  "/help-support-dashboard",
  "/ideas-searched",
  "/lookup",
  "/name-ideas",
  "/nameservers",
  "/premium-domains",
  "/pricing",
  "/shopping-cart",
  "/sign-in",
  "/start-a-business",
  "/track-transfer",
  "/track-transfer-sign-in",
  "/transfer-a-domain",
  "/transfer-guide",
  "/website-hosting",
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

const EXISTING_STATIC_ROUTES = new Set([
  "/",
  ...CANONICAL_ROUTES,
]);

export function generateStaticParams(): { slug: string[] }[] {
  const paths = new Set<string>([
    ...Object.keys(ALIAS_REDIRECTS).filter((p) => p !== "/track-transfer_sign_in"),
    "/track-transfer_Sign_IN",
    "/registrar-disclosures",
  ]);

  for (const g of footerGroups) {
    for (const l of g.links) paths.add(l.href.split("#")[0]);
  }
  for (const l of legalLinks) paths.add(l.href.split("#")[0]);
  for (const l of ecosystemLinks) paths.add(l.href.split("#")[0]);
  for (const n of mainNav) {
    if ("columns" in n) {
      paths.add(n.overview.href.split("#")[0]);
      for (const c of n.columns) {
        for (const i of c.items) paths.add(i.href.split("#")[0]);
      }
    }
  }

  const paramsList: { slug: string[] }[] = [];
  for (const rawPath of paths) {
    if (!rawPath || !rawPath.startsWith("/") || EXISTING_STATIC_ROUTES.has(rawPath)) {
      continue;
    }
    const slug = rawPath.slice(1).split("/").filter(Boolean);
    if (slug.length > 0 && (resolveRedirectTarget(slug) || findLabelForPath("/" + slug.join("/")))) {
      paramsList.push({ slug });
    }
  }
  return paramsList;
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
