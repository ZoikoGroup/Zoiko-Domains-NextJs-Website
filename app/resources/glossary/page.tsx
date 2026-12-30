import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import GlossaryExplorer from "@/components/glossary/GlossaryExplorer";
import GlossaryBottomCta from "@/components/glossary/GlossaryBottomCta";

export const metadata: Metadata = withSeo("/resources/glossary", {
  title: "Domain Glossary | Zoiko Domains",
  description:
    "Understand the terms behind domain registration, transfers, DNS and security.",
  alternates: { canonical: "/resources/glossary" },
});

export default function GlossaryPage() {
  return (
    <main>
      <GlossaryExplorer />
      <GlossaryBottomCta />
    </main>
  );
}
