import type { Metadata } from "next";

/**
 * SEO titles and descriptions per page, from "ZoikoDomains Meta Titles and Descriptions".
 * Titles are used as-is (they already end in "| ZoikoDomains"), so they skip the layout's title template.
 * To change a page's title or description, edit it here.
 */
export const PAGE_SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "ZoikoDomains | Domain Registration, DNS & Security Platform",
    description:
      "Register, transfer, and manage domains with ZoikoDomains. Get transparent pricing, managed DNS, DNSSEC, domain privacy, and seamless Zoiko ecosystem integration.",
  },
  "/domains": {
    title: "Domains | Register, Transfer & Manage | ZoikoDomains",
    description:
      "Explore domain services at ZoikoDomains—search available names, transfer domains securely, manage renewals, and protect your digital identity.",
  },
  "/domains/search": {
    title: "Domain Search | Find Your Perfect Name | ZoikoDomains",
    description:
      "Search available domain names instantly with ZoikoDomains. Discover the right extension for your brand, startup, agency, or personal project.",
  },
  "/domains/bulk-search": {
    title: "Bulk Domain Search | Check Multiple Names | ZoikoDomains",
    description:
      "Search and check availability for multiple domain names at once with ZoikoDomains Bulk Search. Built for agencies, investors, and enterprise teams.",
  },
  "/domains/register": {
    title: "Register a Domain Name | Fast & Secure | ZoikoDomains",
    description:
      "Register your domain name with ZoikoDomains. Enjoy straightforward registration, free DNS management, transfer lock, and domain privacy options.",
  },
  "/domains/transfer": {
    title: "Transfer Your Domain to ZoikoDomains | Simple & Safe",
    description:
      "Move your existing domains to ZoikoDomains with minimal downtime. Benefit from transparent renewal pricing, transfer lock security, and guided support.",
  },
  "/domains/transfer-out": {
    title: "Domain Transfer Out Guide & Policy | ZoikoDomains",
    description:
      "Learn how to unlock your domain, obtain an authorization code, and transfer out from ZoikoDomains securely while complying with registrar policies.",
  },
  "/domains/renew": {
    title: "Renew Your Domain | Protect Ownership | ZoikoDomains",
    description:
      "Keep your domains active and protected with easy renewals at ZoikoDomains. Manage auto-renewal settings and avoid accidental expiration.",
  },
  "/domains/recover": {
    title: "Recover an Expired Domain | Redemption | ZoikoDomains",
    description:
      "Restore expired or grace-period domains through ZoikoDomains. Review recovery timelines, redemption rules, and steps to regain ownership.",
  },
  "/domains/pricing": {
    title: "Domain Pricing | Transparent Registration | ZoikoDomains",
    description:
      "View clear, upfront domain registration, renewal, and transfer pricing at ZoikoDomains across popular gTLDs and specialized extensions.",
  },
  "/domains/lookup": {
    title: "WHOIS & RDAP Domain Lookup Tool | ZoikoDomains",
    description:
      "Look up public domain registration records, nameservers, status codes, and expiration details using the ZoikoDomains WHOIS/RDAP lookup tool.",
  },
  "/domains/extensions": {
    title: "Domain Extensions | Browse TLDs & Pricing | ZoikoDomains",
    description:
      "Browse all supported top-level domain extensions at ZoikoDomains—from .com and .org to .ai, .io, and .dev—with transparent terms and pricing.",
  },
  "/domains/extensions/io": {
    title: ".io Domain Registration | Built for Tech | ZoikoDomains",
    description:
      "Register a .io domain with ZoikoDomains for your SaaS, startup, or tech product. Fast DNS, DNSSEC support, and privacy controls included.",
  },
  "/domains/extensions/ai": {
    title: ".ai Domain Registration | Power Your AI | ZoikoDomains",
    description:
      "Claim your .ai domain name at ZoikoDomains. Ideal for artificial intelligence startups, tools, and research teams looking for a credible web address.",
  },
  "/domains/extensions/dev": {
    title: ".dev Domain Registration | For Developers | ZoikoDomains",
    description:
      "Secure your .dev domain at ZoikoDomains. Purpose-built for developers, engineering teams, and software projects with HTTPS-ready security.",
  },
  "/domains/extensions/org": {
    title: ".org Domain Registration | Trusted Web | ZoikoDomains",
    description:
      "Register a .org domain with ZoikoDomains for nonprofits, communities, open-source projects, and mission-driven organizations worldwide.",
  },
  "/domain-valuation": {
    title: "Domain Valuation | Estimate Domain Value | ZoikoDomains",
    description:
      "Get an instant estimate of your domain name's market value with ZoikoDomains Domain Valuation based on keywords, extension, and demand signals.",
  },
  "/features": {
    title: "Domain Features | Forwarding, DNS & More | ZoikoDomains",
    description:
      "Explore built-in ZoikoDomains features including email forwarding, URL forwarding, managed DNS, DNSSEC, transfer locks, and privacy protection.",
  },
  "/features/email-forwarding": {
    title: "Email Forwarding | Custom Domain Email | ZoikoDomains",
    description:
      "Forward emails from your custom domain addresses straight to your existing inbox with ZoikoDomains Email Forwarding—fast, simple, and free to configure.",
  },
  "/features/url-forwarding": {
    title: "URL Forwarding | Easy Domain Redirects | ZoikoDomains",
    description:
      "Redirect your domain name seamlessly to any website, landing page, or social profile using ZoikoDomains URL Forwarding with full HTTP control.",
  },
  "/dns": {
    title: "Managed DNS | Fast & Reliable Records | ZoikoDomains",
    description:
      "Manage A, AAAA, CNAME, MX, and TXT records effortlessly with ZoikoDomains Managed DNS. Built for speed, uptime, and straightforward administration.",
  },
  "/dns/nameservers": {
    title: "Custom Nameservers & DNS Routing | ZoikoDomains",
    description:
      "Configure custom nameservers, update DNS delegation, and manage authoritative routing easily from your ZoikoDomains dashboard.",
  },
  "/dns/dnssec": {
    title: "DNSSEC Protection | Secure DNS Lookups | ZoikoDomains",
    description:
      "Enable DNSSEC on your domains at ZoikoDomains to protect visitors against DNS spoofing and cache poisoning with cryptographic verification.",
  },
  "/security": {
    title: "Domain Security | Locks, Privacy & DNSSEC | ZoikoDomains",
    description:
      "Protect your domain portfolio with ZoikoDomains security controls—including domain privacy, transfer lock, DNSSEC, and account recovery safeguards.",
  },
  "/security/domain-privacy": {
    title: "Domain Privacy Protection | Hide WHOIS | ZoikoDomains",
    description:
      "Keep your personal contact details off public WHOIS records with ZoikoDomains Domain Privacy Protection to reduce spam and protect your identity.",
  },
  "/security/transfer-lock": {
    title: "Domain Transfer Lock | Prevent Hijacking | ZoikoDomains",
    description:
      "Stop unauthorized domain transfers with ZoikoDomains Transfer Lock. Keep registrar lock enabled until you explicitly approve a move.",
  },
  "/security/report": {
    title: "Report a Security Issue | Disclosure | ZoikoDomains",
    description:
      "Submit security vulnerabilities or suspicious activity responsibly to the ZoikoDomains security team for prompt investigation and remediation.",
  },
  "/trust": {
    title: "Trust & Transparency Center | ZoikoDomains",
    description:
      "Review ZoikoDomains standards for domain security, privacy governance, uptime transparency, and compliance with registrar best practices.",
  },
  // The document lists /abuse; that address redirects to /report-abuse.
  "/report-abuse": {
    title: "Report Abuse | Phishing & Spam Policy | ZoikoDomains",
    description:
      "Report phishing, malware, spam, or trademark abuse involving a domain registered through ZoikoDomains. Our trust team reviews reports promptly.",
  },
  "/solutions": {
    title: "Domain Solutions | Creators to Enterprise | ZoikoDomains",
    description:
      "Discover tailored domain management solutions at ZoikoDomains for individuals, creators, growing agencies, developers, and large organizations.",
  },
  "/solutions/individuals-and-creators": {
    title: "Domains for Individuals & Creators | ZoikoDomains",
    description:
      "Build your personal brand, portfolio, or creator hub with ZoikoDomains. Simple domain setup, forwarding, and privacy protection included.",
  },
  "/solutions/agencies-and-developers": {
    title: "Domains for Agencies & Developers | ZoikoDomains",
    description:
      "Streamline client domain management, bulk searches, custom DNS, and DNSSEC workflows with ZoikoDomains built for agencies and dev teams.",
  },
  "/solutions/organizations": {
    title: "Enterprise Domain Management | ZoikoDomains",
    description:
      "Protect corporate brand portfolios with centralized renewals, transfer locks, DNSSEC, and governance controls on ZoikoDomains.",
  },
  "/ecosystem": {
    title: "Zoiko Ecosystem | Connected Tools | ZoikoDomains",
    description:
      "See how ZoikoDomains connects effortlessly with Zoiko Mail, Zoiko Cloud, and trusted third-party services to power your complete online presence.",
  },
  "/ecosystem/zoiko-mail": {
    title: "Zoiko Mail Integration | Custom Email | ZoikoDomains",
    description:
      "Connect your ZoikoDomains name to Zoiko Mail in minutes for professional, custom-domain business email with pre-configured MX and SPF records.",
  },
  "/ecosystem/zoiko-cloud": {
    title: "Zoiko Cloud Integration | Hosting & DNS | ZoikoDomains",
    description:
      "Pair your ZoikoDomains registration with Zoiko Cloud infrastructure for streamlined DNS routing, SSL setup, and scalable web deployment.",
  },
  "/ecosystem/third-party-services": {
    title: "Third-Party Service Integrations | ZoikoDomains",
    description:
      "Link your ZoikoDomains names with leading email providers, website builders, CDNs, and SaaS platforms using clean DNS integration guides.",
  },
  "/about": {
    title: "About ZoikoDomains | Our Mission & Standards",
    description:
      "Learn about ZoikoDomains, our commitment to transparent domain pricing, reliable DNS infrastructure, and customer-first security standards.",
  },
  "/leadership": {
    title: "Leadership Team | ZoikoDomains",
    description:
      "Meet the leadership team guiding ZoikoDomains' mission to deliver secure, transparent, and modern domain registration and DNS services.",
  },
  "/news-and-updates": {
    title: "News & Updates | Releases & Alerts | ZoikoDomains",
    description:
      "Stay informed with the latest ZoikoDomains product updates, new TLD launches, DNS enhancements, and official company announcements.",
  },
  "/contact": {
    title: "Contact ZoikoDomains | Support & Inquiries",
    description:
      "Reach out to the ZoikoDomains team for domain assistance, billing inquiries, technical support, or partnership opportunities.",
  },
  // The document lists /status; that address redirects to /service-status.
  "/service-status": {
    title: "System Status | DNS & Registrar Uptime | ZoikoDomains",
    description:
      "Monitor live operational status, DNS availability, registration services, and scheduled maintenance windows for ZoikoDomains.",
  },
  "/resources": {
    title: "Domain Resources | Guides & Glossary | ZoikoDomains",
    description:
      "Explore ZoikoDomains guides, tutorials, and glossary articles covering domain registration, transfers, DNS management, and online security.",
  },
  "/resources/guides": {
    title: "Domain & DNS Guides | How-To Articles | ZoikoDomains",
    description:
      "Step-by-step guides from ZoikoDomains on registering domains, setting up DNSSEC, configuring forwarding, and managing smooth domain transfers.",
  },
  "/resources/glossary": {
    title: "Domain & DNS Glossary | Key Terms | ZoikoDomains",
    description:
      "Understand essential domain terms—from A records and CNAME to DNSSEC, EPP codes, and RDAP—with the clear ZoikoDomains Glossary.",
  },
  "/help": {
    title: "Help Center | Support & FAQs | ZoikoDomains",
    description:
      "Find quick answers and troubleshooting articles for domain registration, DNS updates, renewals, transfers, and account security at ZoikoDomains.",
  },
  "/help/categories/transfers": {
    title: "Domain Transfer Help Articles | ZoikoDomains",
    description:
      "Get step-by-step help with inbound transfers, outbound unlocks, EPP authorization codes, and transfer timelines at the ZoikoDomains Help Center.",
  },
  "/help/account-recovery": {
    title: "Account Recovery | Regain Access | ZoikoDomains",
    description:
      "Lost access to your ZoikoDomains account? Follow our secure verification steps to recover your login and protect your registered domains.",
  },
  "/help/complaints": {
    title: "Complaints & Escalation Process | ZoikoDomains",
    description:
      "Submit a formal service complaint or escalate an unresolved support issue with ZoikoDomains for transparent review and timely resolution.",
  },
  "/legal": {
    title: "Legal Hub | Policies & Agreements | ZoikoDomains",
    description:
      "Access all ZoikoDomains legal agreements, registrar terms, privacy policies, renewal disclosures, and acceptable use rules in one place.",
  },
  "/legal/terms": {
    title: "Terms of Service | Legal Agreement | ZoikoDomains",
    description:
      "Read the ZoikoDomains Terms of Service governing account use, domain registrations, renewals, transfers, and platform responsibilities.",
  },
  "/legal/registration": {
    title: "Domain Registration Agreement | ZoikoDomains",
    description:
      "Review the official ZoikoDomains Domain Registration Agreement covering registrant rights, obligations, accuracy requirements, and expiration rules.",
  },
  "/legal/registrar-and-registry-terms": {
    title: "Registrar & Registry Terms | ZoikoDomains",
    description:
      "Review applicable registrar and registry-specific policies, reserved name rules, and TLD conditions for domains managed through ZoikoDomains.",
  },
  "/legal/registration-data": {
    title: "Registration Data & WHOIS Policy | ZoikoDomains",
    description:
      "Learn how ZoikoDomains collects, stores, displays, and protects domain registration contact data in compliance with RDAP and privacy standards.",
  },
  "/legal/renewals": {
    title: "Domain Renewal & Expiration Policy | ZoikoDomains",
    description:
      "Understand ZoikoDomains auto-renewal practices, expiration reminders, grace periods, and redemption fees before your domain expires.",
  },
  "/legal/transfers": {
    title: "Domain Transfer Policy | ZoikoDomains",
    description:
      "Review ZoikoDomains transfer eligibility rules, 60-day transfer locks, authorization code procedures, and registrar transfer protections.",
  },
  "/legal/refunds": {
    title: "Refund Policy | Payments & Credits | ZoikoDomains",
    description:
      "Read the ZoikoDomains Refund Policy covering eligibility criteria for domain registrations, renewals, transfers, and add-on services.",
  },
  "/legal/domain-disputes": {
    title: "Domain Dispute Policy (UDRP) | ZoikoDomains",
    description:
      "Read the ZoikoDomains Domain Dispute Policy explaining UDRP procedures, administrative proceedings, and compliance with dispute decisions.",
  },
  "/legal/acceptable-use": {
    title: "Acceptable Use Policy | Abuse Rules | ZoikoDomains",
    description:
      "Review the ZoikoDomains Acceptable Use Policy prohibiting phishing, malware, spam, illegal content, and abusive domain activity.",
  },
  "/legal/privacy": {
    title: "Privacy Policy | Data Protection | ZoikoDomains",
    description:
      "Learn how ZoikoDomains collects, uses, secures, and shares personal data across our domain registration and DNS management services.",
  },
  "/legal/us-privacy-rights": {
    title: "US Privacy Rights Notice | ZoikoDomains",
    description:
      "Review your state-specific privacy rights—including access, deletion, and opt-out requests—under US privacy laws at ZoikoDomains.",
  },
  "/legal/cookies": {
    title: "Cookie Policy | Tracking Disclosures | ZoikoDomains",
    description:
      "Understand what cookies and similar technologies ZoikoDomains uses to operate the site, improve performance, and honor your preferences.",
  },
  "/cookie-preferences": {
    title: "Cookie Preferences | Manage Consent | ZoikoDomains",
    description:
      "Customize your cookie settings at ZoikoDomains to manage essential, analytics, and functional tracking preferences anytime.",
  },
  "/accessibility": {
    title: "Accessibility Statement | ZoikoDomains",
    description:
      "Read ZoikoDomains' commitment to inclusive digital accessibility, usability standards, and how to contact us for assistance.",
  },
  "/legal/accessibility": {
    title: "Accessibility Compliance Policy | ZoikoDomains",
    description:
      "Review ZoikoDomains' formal accessibility policy, conformance targets, and feedback channels for reporting web accessibility barriers.",
  },
};

/** Applies the SEO title/description for `path` on top of a page's own metadata (canonical, robots, etc. are kept). */
export function withSeo(path: string, base: Metadata = {}): Metadata {
  const seo = PAGE_SEO[path];
  if (!seo) return base;
  const { title, description } = seo;
  return {
    ...base,
    title: { absolute: title },
    description,
    openGraph: { ...base.openGraph, title, description },
    twitter: { ...base.twitter, title, description },
  };
}
