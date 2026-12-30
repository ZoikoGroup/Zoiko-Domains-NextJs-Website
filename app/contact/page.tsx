import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { plusJakartaSans } from "@/app/fonts";
import ContactSupportHero from "@/components/contact-support/ContactSupportHero";
import SupportRequestSection from "@/components/contact-support/SupportRequestSection";
import OtherInquiriesSection from "@/components/contact-support/OtherInquiriesSection";

export const metadata: Metadata = withSeo("/contact", {
  title: "Contact Support",
  description:
    "Get help with your domain. Choose the type of inquiry that best describes what you need or send a support request.",
  alternates: { canonical: "/contact" },
});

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
