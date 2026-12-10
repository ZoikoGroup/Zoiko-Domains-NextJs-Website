import type { Metadata } from "next";
import DomainFaqsExplorer from "@/components/domain-faqs/DomainFaqsExplorer";
import DomainFaqsHelpSection from "@/components/domain-faqs/DomainFaqsHelpSection";

export const metadata: Metadata = {
  title: "Domain FAQs",
  description:
    "Find answers to common questions about choosing, registering, renewing, transferring, securing, and managing a domain with Zoiko Domains.",
  alternates: { canonical: "/help/categories/domains" },
};

export default function DomainFaqsPage() {
  return (
    <main>
      <DomainFaqsExplorer />
      <DomainFaqsHelpSection />
    </main>
  );
}
