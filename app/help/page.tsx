import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import HelpCenterExplorer from "@/components/help-center/HelpCenterExplorer";
import HelpCenterBottom from "@/components/help-center/HelpCenterBottom";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Find answers, solve domain issues, and manage your digital presence with Zoiko Domains.",
  alternates: { canonical: "/help" },
};

export default function HelpCenterPage() {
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
      <HelpCenterExplorer />
      <HelpCenterBottom />
    </div>
  );
}
