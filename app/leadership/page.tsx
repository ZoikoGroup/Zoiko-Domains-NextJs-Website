import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import LeadershipClient from "@/components/leadership/LeadershipClient";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Learn about the people responsible for guiding Zoiko Domains and its corporate operator, Zoiko Tech Inc.",
  alternates: { canonical: "/leadership" },
};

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
