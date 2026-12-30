import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import LeadershipClient from "@/components/leadership/LeadershipClient";

export const metadata: Metadata = withSeo("/leadership", {
  title: "Leadership",
  description:
    "Learn about the people responsible for guiding Zoiko Domains and its corporate operator, Zoiko Tech Inc.",
  alternates: { canonical: "/leadership" },
});

export default function LeadershipPage() {
  return (
    <div
      className={plusJakartaSans.variable}
      style={
        {
          "--font-display":
            "var(--font-plus-jakarta), var(--font-inter), ui-sans-serif, sans-serif",
        } as React.CSSProperties
      }
    >
      <LeadershipClient />
    </div>
  );
}
