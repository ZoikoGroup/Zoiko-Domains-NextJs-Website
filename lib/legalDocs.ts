import type { LegalSection } from "@/components/templates/LegalDocPage";

export type LegalDocEntry = {
  slug: string;
  title: string;
  description: string;
  effectiveDate: string;
  sections: LegalSection[];
};

export const LEGAL_DOCS: Record<string, LegalDocEntry> = {
  terms: {
    slug: "terms",
    title: "Terms of Service",
    description: "General terms governing your use of Zoiko Domains websites, tools, and customer portal.",
    effectiveDate: "December 2026",
    sections: [
      { id: "scope", heading: "1. Scope of Services", body: ["These Terms of Service govern your access to Zoiko Domains (a Zoiko Tech Inc. brand) websites, domain search tools, and account management services."] },
      { id: "accounts", heading: "2. Account Responsibilities", body: ["You are responsible for maintaining accurate account details, safeguarding your sign-in credentials, and enabling MFA or passkeys where available."] },
      { id: "pricing", heading: "3. Pricing & Billing", body: ["Applicable registration, renewal, transfer, and recovery fees are displayed prior to order confirmation. All US launch pricing is stated in USD."] },
      { id: "compliance", heading: "4. Acceptable Use & Compliance", body: ["Use of domain services must comply with our Acceptable Use Policy, applicable registry rules, and all applicable laws."] },
    ],
  },
  registration: {
    slug: "registration",
    title: "Domain Registration Agreement",
    description: "Terms governing domain name registrations, registrant rights, and contact accuracy requirements.",
    effectiveDate: "December 2026",
    sections: [
      { id: "registrant", heading: "1. Registrant Obligations", body: ["Registrants must provide accurate, complete, and up-to-date contact information and complete required contact verification within the applicable verification window."] },
      { id: "sponsor", heading: "2. Sponsoring Registrar & Registry Rules", body: ["Domain registrations are subject to the rules of the applicable sponsoring registrar and top-level domain registry operator."] },
      { id: "rights", heading: "3. Registrant Rights & Responsibilities", body: ["You retain control over your domain configuration, nameservers, and transfer portability subject to registry transfer locks and verification rules."] },
    ],
  },
  "registrar-and-registry-terms": {
    slug: "registrar-and-registry-terms",
    title: "Applicable Registrar & Registry Terms",
    description: "Sponsoring registrar disclosures and TLD registry operator terms applicable to your domains.",
    effectiveDate: "December 2026",
    sections: [
      { id: "disclosures", heading: "1. Registrar Disclosures", body: ["Zoiko Domains displays the applicable sponsoring registrar and registry eligibility rules for each extension prior to registration or transfer."] },
      { id: "registry", heading: "2. Registry-Specific Policies", body: ["Certain country-code and specialized TLDs require local presence, eligibility verification, or specific dispute resolution rules."] },
    ],
  },
  renewals: {
    slug: "renewals",
    title: "Renewal & Expiration Policy",
    description: "How domain renewals, auto-renewals, grace periods, and expired domain recovery work.",
    effectiveDate: "December 2026",
    sections: [
      { id: "autorenew", heading: "1. Auto-Renewal & Notices", body: ["Domains with auto-renew enabled are billed prior to expiration. Advance renewal reminders are sent before the expiration date."] },
      { id: "grace", heading: "2. Renewal Grace Period", body: ["Following expiration, eligible domains enter a renewal grace period during which standard renewal rates generally apply."] },
      { id: "redemption", heading: "3. Redemption & Restoration", body: ["Domains not renewed during the grace period may enter a registry redemption period subject to registry restoration fees."] },
    ],
  },
  transfers: {
    slug: "transfers",
    title: "Transfer Policy",
    description: "Requirements and timelines for transferring domains into or out of Zoiko Domains.",
    effectiveDate: "December 2026",
    sections: [
      { id: "transfer-in", heading: "1. Transferring In", body: ["To transfer a domain in, unlock the domain at your current registrar, obtain the EPP/authorization code, and confirm eligibility."] },
      { id: "transfer-out", heading: "2. Transferring Out", body: ["You may unlock eligible domains and reveal your authorization code from your account workspace after step-up authentication."] },
    ],
  },
  refunds: {
    slug: "refunds",
    title: "Refund & Cancellation Policy",
    description: "Eligibility and timelines for refunds on domain registrations, renewals, and transfers.",
    effectiveDate: "December 2026",
    sections: [
      { id: "registrations", heading: "1. Domain Registrations", body: ["Refund eligibility depends on registry add-grace rules and whether the registration has been provisioned with the registry."] },
      { id: "renewals-transfers", heading: "2. Renewals & Transfers", body: ["Failed transfers that do not complete are refunded automatically. Completed renewals are subject to registry cancellation rules."] },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How Zoiko Domains collects, uses, protects, and shares personal information.",
    effectiveDate: "December 2026",
    sections: [
      { id: "collection", heading: "1. Information We Collect", body: ["We collect account details, registrant contact information required for domain provisioning, billing metadata, and security logs."] },
      { id: "protection", heading: "2. Domain Privacy & Redaction", body: ["Where eligible, personal registrant contact details are redacted from public registration-data lookups."] },
      { id: "rights", heading: "3. Your Privacy Rights", body: ["You may review, export, or request deletion of eligible personal data via your account privacy settings or our Privacy Rights form."] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    description: "How Zoiko Domains uses strictly necessary and optional cookies.",
    effectiveDate: "December 2026",
    sections: [
      { id: "essential", heading: "1. Essential Cookies", body: ["Strictly necessary cookies maintain authenticated sessions, CSRF protection, and cart state."] },
      { id: "preferences", heading: "2. Managing Preferences", body: ["You can update optional cookie and consent settings at any time on the Privacy Choices page."] },
    ],
  },
  "us-privacy-rights": {
    slug: "us-privacy-rights",
    title: "US Privacy Rights",
    description: "State-specific privacy disclosures and rights for United States residents.",
    effectiveDate: "December 2026",
    sections: [
      { id: "rights", heading: "1. Access, Correction & Deletion", body: ["Eligible US residents may request access to, correction of, or deletion of personal information held by Zoiko Domains."] },
      { id: "optout", heading: "2. Consent & Opt-Out Controls", body: ["Use our Privacy Choices page to manage consent preferences."] },
    ],
  },
  "acceptable-use": {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    description: "Prohibited activities and abuse enforcement standards for domains managed via Zoiko Domains.",
    effectiveDate: "December 2026",
    sections: [
      { id: "prohibited", heading: "1. Prohibited Conduct", body: ["Domains may not be used for phishing, malware distribution, botnet command and control, spam, or unlawful activity."] },
      { id: "enforcement", heading: "2. Review & Enforcement", body: ["Verified abuse reports may result in domain suspension or termination in accordance with registry and registrar policies."] },
    ],
  },
  "domain-disputes": {
    slug: "domain-disputes",
    title: "Domain Disputes",
    description: "Overview of UDRP, URS, and registrar dispute handling procedures.",
    effectiveDate: "December 2026",
    sections: [
      { id: "udrp", heading: "1. Uniform Dispute Policies", body: ["Domain ownership disputes are governed by applicable registry dispute policies, including UDRP and URS where applicable."] },
      { id: "locks", heading: "2. Dispute Locks", body: ["Upon receipt of a formal dispute notice, the domain may be placed under a registrar lock pending resolution."] },
    ],
  },
  "registration-data": {
    slug: "registration-data",
    title: "Registration Data Policy & Requests",
    description: "How RDAP/WHOIS registration data is published, redacted, and requested.",
    effectiveDate: "December 2026",
    sections: [
      { id: "redaction", heading: "1. Public Lookup & Redaction", body: ["Public registration-data lookups display technical domain status while redacting personal registrant PII where required."] },
      { id: "requests", heading: "2. Lawful Disclosure Requests", body: ["Authorized parties may submit lawful requests for non-public registration data through our request workflow."] },
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility Statement",
    description: "Our commitment to digital accessibility across Zoiko Domains.",
    effectiveDate: "December 2026",
    sections: [
      { id: "commitment", heading: "1. Standards & Commitment", body: ["Zoiko Domains strives to conform to WCAG 2.1 Level AA across public and authenticated customer experiences."] },
      { id: "feedback", heading: "2. Accessibility Feedback", body: ["If you encounter an accessibility barrier, please reach out via our Accessibility Assistance page or Contact Support."] },
    ],
  },
};
