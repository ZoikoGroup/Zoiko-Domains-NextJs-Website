import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import DomainGuidesExplorer from "@/components/domain-guides/DomainGuidesExplorer";
import GuidesFooterCta from "@/components/domain-guides/GuidesFooterCta";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Domain Guides",
  description:
    "Find practical guidance for choosing, registering, transferring and managing a domain.",
  alternates: { canonical: "/resources/guides" },
};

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
