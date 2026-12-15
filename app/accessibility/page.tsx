import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import AccessibilityClient from "@/components/accessibility/AccessibilityClient";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Learn about our accessibility approach for Zoiko Domains, report an accessibility barrier, or request assistance completing a domain task.",
  alternates: { canonical: "/accessibility" },
};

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
