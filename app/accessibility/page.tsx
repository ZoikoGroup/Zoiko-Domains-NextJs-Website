import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { montserrat } from "@/app/fonts";
import AccessibilityClient from "@/components/accessibility/AccessibilityClient";


export const metadata: Metadata = withSeo("/accessibility", {
  title: "Accessibility",
  description:
    "Learn about our accessibility approach for Zoiko Domains, report an accessibility barrier, or request assistance completing a domain task.",
  alternates: { canonical: "/accessibility" },
});

export default function AccessibilityPage() {
  return (
    <div
      className={montserrat.variable}
      style={
        {
          "--font-display":
            "var(--font-montserrat), var(--font-inter), ui-sans-serif, sans-serif",
        } as React.CSSProperties
      }
    >
      <AccessibilityClient />
    </div>
  );
}
