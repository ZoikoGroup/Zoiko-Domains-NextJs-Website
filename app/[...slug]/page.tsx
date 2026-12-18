import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Construction } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { findLabelForPath } from "@/lib/navigation";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

type RouteSpec = {
  label: string;
  indexable: boolean;
};

/**
 * Remaining P0/P1 routes from Zoiko_Domains_URL_Path_Architecture_V1.0.docx
 * that do not yet have a dedicated app/<route>/page.tsx.
 */
const DOC_PLACEHOLDER_ROUTES: Record<string, RouteSpec> = {
  "/domains/bulk-search/results": { label: "Bulk Search Results", indexable: false },
  "/domains/lookup/results": { label: "Lookup Result", indexable: false },
  "/domains/pricing/compare": { label: "Pricing Comparison", indexable: false },
  "/resources/search": { label: "Resource Search Results", indexable: false },
  "/help/search": { label: "Help Search Results", indexable: false },
  "/contact/confirmation": { label: "Contact Confirmation", indexable: false },
  "/security/report/submit": { label: "Submit Security Report", indexable: false },
  "/abuse/submit": { label: "Abuse Submission", indexable: false },
  "/abuse/confirmation": { label: "Abuse Report Confirmation", indexable: false },
  "/partners/inquire": { label: "Partner Inquiry Form", indexable: false },
  "/legal/registration-data/request": { label: "Registration Data Request Form", indexable: false },
  "/legal/privacy/request": { label: "Privacy Rights Request Form", indexable: false },
  "/403": { label: "Access Denied (403)", indexable: false },
  "/maintenance": { label: "Scheduled Maintenance", indexable: false },
};

const ALIAS_REDIRECTS: Record<string, string> = {
  // Sign-in lives in the Zoiko Domains app, not on this website.
  "/login": "https://app.zoikodomains.com/login",
  "/auth": "https://app.zoikodomains.com/login",
  "/auth/passkey/enroll": "https://app.zoikodomains.com/login",
  "/auth/verify-email": "https://app.zoikodomains.com/login",
  "/auth/resend-verification": "https://app.zoikodomains.com/login",
  "/auth/forgot-password": "https://app.zoikodomains.com/login",
  "/auth/reset-password": "https://app.zoikodomains.com/login",
  "/auth/mfa": "https://app.zoikodomains.com/login",
  "/auth/recovery": "https://app.zoikodomains.com/login",
  "/auth/session-expired": "https://app.zoikodomains.com/login",
  "/auth/signed-out": "https://app.zoikodomains.com/login",
  "/auth/accept-invitation": "https://app.zoikodomains.com/login",
  "/auth/callback": "https://app.zoikodomains.com/login",
  "/signin": "https://app.zoikodomains.com/login",
  "/sign-in": "https://app.zoikodomains.com/login",
  // Old cart URLs go to the checkout cart; old settings URLs go to sign-in.
  "/shopping-cart": "/checkout",
  "/cart": "/checkout",
  "/account-settings": "https://app.zoikodomains.com/login",
  "/account/settings": "https://app.zoikodomains.com/login",
  // The account dashboard is a separate app: old /account URLs go to sign-in.
  "/account": "https://app.zoikodomains.com/login",
  "/account/domains": "https://app.zoikodomains.com/login",
  "/account/dns": "https://app.zoikodomains.com/login",
  "/account/billing": "https://app.zoikodomains.com/login",
  "/account/orders": "https://app.zoikodomains.com/login",
  "/account/renewals": "https://app.zoikodomains.com/login",
  "/account/transfers": "https://app.zoikodomains.com/login",
  "/account/support": "https://app.zoikodomains.com/login",
  "/account/support/tickets/new": "https://app.zoikodomains.com/login",
  "/account/connections": "https://app.zoikodomains.com/login",
  "/account/domains/export": "https://app.zoikodomains.com/login",
  "/account/domains/bulk": "https://app.zoikodomains.com/login",
  "/account/renewals/expired": "https://app.zoikodomains.com/login",
  "/account/renewals/auto-renewal": "https://app.zoikodomains.com/login",
  "/account/renewals/history": "https://app.zoikodomains.com/login",
  "/account/transfers/in/new": "https://app.zoikodomains.com/login",
  "/account/connections/mail": "https://app.zoikodomains.com/login",
  "/account/connections/cloud": "https://app.zoikodomains.com/login",
  "/account/connections/callback": "https://app.zoikodomains.com/login",
  "/account/billing/invoices": "https://app.zoikodomains.com/login",
  "/account/billing/payment-methods": "https://app.zoikodomains.com/login",
  "/account/billing/profile": "https://app.zoikodomains.com/login",
  "/account/billing/transactions": "https://app.zoikodomains.com/login",
  "/account/support/tickets": "https://app.zoikodomains.com/login",
  "/account/status": "https://app.zoikodomains.com/login",
  "/account/settings/profile": "https://app.zoikodomains.com/login",
  "/account/settings/security": "https://app.zoikodomains.com/login",
  "/account/settings/security/methods": "https://app.zoikodomains.com/login",
  "/account/settings/security/sessions": "https://app.zoikodomains.com/login",
  "/account/settings/security/recovery": "https://app.zoikodomains.com/login",
  "/account/notifications": "https://app.zoikodomains.com/login",
  "/account/settings/notifications": "https://app.zoikodomains.com/login",
  "/account/settings/privacy": "https://app.zoikodomains.com/login",
  "/account/settings/privacy/requests": "https://app.zoikodomains.com/login",
  "/account/settings/team": "https://app.zoikodomains.com/login",
  "/account/settings/activity": "https://app.zoikodomains.com/login",
  "/about-us": "/about",
  "/news": "/news-and-updates",
  "/about/news": "/news-and-updates",
  "/pricing": "/domains/pricing",
  "/transfer-pricing": "/domains/pricing",
  "/domain-search": "/domains/search",
  "/domains/valuation": "/domain-valuation",
  "/valuation": "/domain-valuation",
  "/bulk-search": "/domains/bulk-search",
  "/lookup": "/domains/lookup",
  "/transfer-a-domain": "/domains/transfer",
  "/transfer-out": "/domains/transfer-out",
  "/renew-a-domain": "/domains/renew",
  "/dns-management": "/dns",
  "/manage-dns-records": "/dns",
  "/dnssec": "/dns/dnssec",
  "/nameservers": "/dns/nameservers",
  "/domain-security": "/security",
  "/domain-privacy": "/security/domain-privacy",
  "/account-security": "/security/account-protection",
  "/creators-professionals": "/solutions/individuals-and-creators",
  "/creators-and-professionals": "/solutions/individuals-and-creators",
  "/start-a-business": "/solutions/small-businesses",
  "/agencies-developers": "/solutions/agencies-and-developers",
  "/agencies-and-developers": "/solutions/agencies-and-developers",
  "/enterprise": "/solutions/organizations",
  "/zoiko-mail": "/ecosystem/zoiko-mail",
  "/business-email": "/ecosystem/zoiko-mail",
  "/connect-to-business-email": "/features/email-forwarding",
  "/connect-to-a-website": "/ecosystem/third-party-services",
  "/zoiko-cloud": "/ecosystem/zoiko-cloud",
  "/website-hosting": "/ecosystem/zoiko-cloud",
  "/website-and-hosting": "/ecosystem/zoiko-cloud",
  "/explore-the-zoiko-ecosystem": "/ecosystem",
  "/ecosystem-zoiko-ecosystem": "/ecosystem",
  "/domain-guides": "/resources/guides",
  "/transfer-guide": "/resources/guides/domain-transfer",
  "/glossary": "/resources/glossary",
  "/contact-support": "/contact",
  "/help-center": "/help",
  "/domain-faqs": "/help/categories/domains",
  "/transfer-faqs": "/help/categories/transfers",
  "/trust-center": "/trust",
  "/report-a-security-issue": "/security/report",
  "/security-reporting": "/security/report",
  "/terms-of-service": "/legal/terms",
  "/domain-registration-agreement": "/legal/registration",
  "/registration-agreement": "/legal/registration",
  "/privacy-policy": "/legal/privacy",
  "/privacy": "/legal/privacy",
  "/cookie-notice": "/legal/cookies",
  "/refund-policy": "/legal/refunds",
  "/renewal-and-expiry": "/legal/renewals",
  "/renewal-expiry-policy": "/legal/renewals",
  "/renewal-and-expiry-policy": "/legal/renewals",
  "/acceptable-use-policy": "/legal/acceptable-use",
  "/domain-disputes": "/legal/domain-disputes",
  "/registration-data-requests": "/legal/registration-data",
  "/registrar-disclosures": "/legal/registrar-and-registry-terms",
  "/your-privacy-choices": "/privacy-choices",
  "/more-zoiko-products": "/ecosystem",
  "/account-overview": "https://app.zoikodomains.com/login",
  "/domain-workspace": "https://app.zoikodomains.com/login",
  "/help-support-dashboard": "https://app.zoikodomains.com/login",
  "/websites-email-dashboard": "https://app.zoikodomains.com/login",
  "/track-transfer": "https://app.zoikodomains.com/login",
  "/track-a-transfer": "https://app.zoikodomains.com/login",
  "/track-transfer_sign_in": "https://app.zoikodomains.com/login",
  "/account-recovery": "/help/account-recovery",
  "/help-account-recovery": "/help/account-recovery",
};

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
  if (DOC_PLACEHOLDER_ROUTES[normalized] && raw !== normalized) {
    return normalized;
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const fullPath = "/" + slug.join("/");
  const spec = DOC_PLACEHOLDER_ROUTES[fullPath];
  const title = spec?.label ?? findLabelForPath(fullPath) ?? "Page";

  if (spec && !spec.indexable) {
    return {
      title,
      robots: { index: false, follow: false },
    };
  }

  return {
    title,
    alternates: { canonical: fullPath },
  };
}

export function generateStaticParams(): { slug: string[] }[] {
  const paths = new Set<string>([
    ...Object.keys(DOC_PLACEHOLDER_ROUTES),
    ...Object.keys(ALIAS_REDIRECTS),
  ]);

  const paramsList: { slug: string[] }[] = [];
  for (const rawPath of paths) {
    const slug = rawPath.slice(1).split("/").filter(Boolean);
    if (slug.length > 0) {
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
  const spec = DOC_PLACEHOLDER_ROUTES[fullPath];
  const label = spec?.label ?? findLabelForPath(fullPath);
  if (!label) notFound();

  return (
    <>
      <PageHero
        eyebrow="Coming soon"
        crumbs={[{ label }]}
        title={label}
        description="We're putting the finishing touches on this page. Check back soon."
      />
      <section className="bg-white py-20">
        <div className="container-x flex flex-col items-center text-center">
          <Construction className="h-14 w-14 text-brand-500" />
          <p className="mt-4 max-w-md text-slate-600">
            In the meantime, you can search for a domain or explore our pricing.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-6 py-3 font-semibold text-white transition hover:bg-brand-600"
            >
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            <Link
              href="/domains/pricing"
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-ink-900"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
