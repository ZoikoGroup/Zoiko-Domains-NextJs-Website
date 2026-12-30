import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import DomainGuidesExplorer from "@/components/domain-guides/DomainGuidesExplorer";
import GuidesFooterCta from "@/components/domain-guides/GuidesFooterCta";

export const metadata: Metadata = withSeo("/resources/guides", {
  title: "Domain Guides",
  description:
    "Find practical guidance for choosing, registering, transferring and managing a domain.",
  alternates: { canonical: "/resources/guides" },
});

export default function DomainGuidesPage() {
  return (
    <div
      className={`${plusJakartaSans.variable} bg-white`}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <DomainGuidesExplorer />
      <GuidesFooterCta />
    </div>
  );
}
