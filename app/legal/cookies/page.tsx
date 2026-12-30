import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CookieNoticeBottomSections from "@/components/cookie-notice/CookieNoticeBottomSections";
import CookieNoticeClient from "@/components/cookie-notice/CookieNoticeClient";

export const metadata: Metadata = withSeo("/legal/cookies", {
  title: "Cookie Notice",
  description:
    "Learn how cookies and similar technologies are used on Zoiko Domains, browse the searchable technology inventory, and manage your preferences.",
  alternates: { canonical: "/legal/cookies" },
});

export default function CookieNoticePage() {
  return (
    <main>
      <CookieNoticeClient />
      <CookieNoticeBottomSections />
    </main>
  );
}
