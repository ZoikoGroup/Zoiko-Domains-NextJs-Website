import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CookiePreferencesClient from "@/components/cookie-preferences/CookiePreferencesClient";
import CookieRelatedAndHelp from "@/components/cookie-preferences/CookieRelatedAndHelp";

export const metadata: Metadata = withSeo("/cookie-preferences", {
  title: "Cookie Preferences",
  description:
    "Choose which optional cookies and similar technologies Zoiko Domains may use in this browser, review category rules, and adjust or withdraw consent at any time.",
  alternates: { canonical: "/cookie-preferences" },
});

export default function CookiePreferencesPage() {
  return (
    <main>
      <CookiePreferencesClient />
      <CookieRelatedAndHelp />
    </main>
  );
}
