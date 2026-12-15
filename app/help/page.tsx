import type { Metadata } from "next";
import { plusJakartaSans } from "@/app/fonts";
import HelpCenterExplorer from "@/components/help-center/HelpCenterExplorer";
import HelpCenterBottom from "@/components/help-center/HelpCenterBottom";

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
