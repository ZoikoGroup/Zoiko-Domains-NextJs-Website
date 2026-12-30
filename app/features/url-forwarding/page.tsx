import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import InfoHubPage from "@/components/templates/InfoHubPage";

export const metadata: Metadata = withSeo("/features/url-forwarding", {
  title: "URL Forwarding",
  description: "Redirect your domain or subdomains to any destination URL with 301 or 302 forwarding.",
  alternates: { canonical: "/features/url-forwarding" },
});

export default function UrlForwardingPage() {
  return (
    <InfoHubPage
      eyebrow="Features"
      crumbs={[{ label: "Features", href: "/features" }, { label: "URL Forwarding" }]}
      title="Clean URL forwarding for any domain"
      description="Point your domain or subdomain to an existing website, portfolio, or landing page using permanent (301) or temporary (302) redirects."
      primaryCta={{ label: "Configure URL forwarding", href: "https://app.zoikodomains.com/login" }}
      secondaryCta={{ label: "View DNS features", href: "/dns" }}
      cards={[
        { title: "301 Permanent Redirects", description: "Consolidate alternate domain names onto your primary brand domain.", href: "https://app.zoikodomains.com/login", ctaLabel: "Manage domains" },
        { title: "Path Preservation", description: "Forward root domains or specific paths cleanly without managing a server.", href: "/dns", ctaLabel: "DNS options" },
        { title: "Third-Party Connections", description: "Connect your domain to external website builders or hosting platforms.", href: "/ecosystem/third-party-services", ctaLabel: "View connections" },
      ]}
    />
  );
}
