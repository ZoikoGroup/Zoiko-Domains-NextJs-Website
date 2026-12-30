import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import NewsAndUpdatesClient from "@/components/news-and-updates/NewsAndUpdatesClient";

export const metadata: Metadata = withSeo("/news-and-updates", {
  title: "News & Updates",
  description:
    "Explore company announcements and domain service updates from Zoiko Domains — dated, sourced and corrected in the open.",
  alternates: { canonical: "/news-and-updates" },
});

export default function NewsAndUpdatesPage() {
  return <NewsAndUpdatesClient />;
}
