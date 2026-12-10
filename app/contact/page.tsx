import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ContactSupportHero from "@/components/contact-support/ContactSupportHero";
import SupportRequestSection from "@/components/contact-support/SupportRequestSection";
import OtherInquiriesSection from "@/components/contact-support/OtherInquiriesSection";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Contact Support",
  description:
    "Get help with your domain. Choose the type of inquiry that best describes what you need or send a support request.",
  alternates: { canonical: "/contact" },
};

export default function ContactSupportPage() {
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
      <ContactSupportHero />
      <SupportRequestSection />
      <OtherInquiriesSection />
    </div>
  );
}
