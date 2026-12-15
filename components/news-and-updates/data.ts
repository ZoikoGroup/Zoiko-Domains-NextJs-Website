export const ASSETS = "/news-and-updates";

export type UpdateCategory = "company" | "product" | "policy";

export const CATEGORIES: Record<
  UpdateCategory,
  { label: string; dotClass: string }
> = {
  company: { label: "Company", dotClass: "bg-[#3DD6B5]" },
  product: { label: "Product & service", dotClass: "bg-[#E2A83A]" },
  policy: { label: "Policy", dotClass: "bg-[#6EA8FE]" },
};

export type NewsUpdate = {
  slug: string;
  category: UpdateCategory;
  title: string;
  summary: string;
  /** ISO date, e.g. "2026-12-01" */
  publishedAt: string;
  /** ISO date of the most recent correction or revision, if any */
  updatedAt?: string;
  href: string;
};

/**
 * Approved, dated announcements only. Leave empty until an update has been
 * approved for publication — the page shows an empty state instead of
 * placeholder news.
 */
export const NEWS_UPDATES: NewsUpdate[] = [];

export const TRUST_POINTS = [
  { key: "dated", title: "Dated", body: "Publication and update dates shown" },
  { key: "sourced", title: "Sourced", body: "Original references linked" },
  {
    key: "corrected",
    title: "Corrected openly",
    body: "Changes noted, never rewritten silently",
  },
  {
    key: "approved",
    title: "Approved only",
    body: "No placeholder or unofficial news",
  },
] as const;

export const ABOUT_LINKS = [
  { label: "Our Purpose", href: "/about#our-purpose" },
  { label: "Our Approach", href: "/about#our-approach" },
  { label: "Leadership", href: "/leadership" },
  { label: "Careers", href: "/contact" },
  { label: "Media & corporate inquiries — Contact", href: "/contact" },
] as const;

export const EDITORIAL_FAQS = [
  {
    question: "What gets published here?",
    answer:
      "Approved announcements from Zoiko Domains and its operator, Zoiko Tech Inc. — company news, changes to our products and services, and updates to policies that affect customers. Each update is dated and leads with what changed, who it affects and what, if anything, you need to do.",
  },
  {
    question: "How are corrections handled?",
    answer:
      "If we get something wrong, we correct it in the open. The update keeps its original publication date, shows the date it was revised, and includes a note describing what changed. We never silently rewrite a published update.",
  },
  {
    question: "What if an update is replaced?",
    answer:
      "When a newer announcement supersedes an older one, the older update stays available and is clearly marked as replaced, with a link to the current information — so you can always see the full history.",
  },
  {
    question: "Is this where I get help with my domain?",
    answer:
      "No. News explains what changed across our services. For help with your own domain, account, renewal, DNS or transfer, visit the Help Center or contact Support. For live incidents and maintenance, check Service Status.",
  },
] as const;
