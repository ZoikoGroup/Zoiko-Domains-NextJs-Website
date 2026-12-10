import type { Metadata } from "next";
import ContactsVerificationDashboard from "@/components/contacts-verification/ContactsVerificationDashboard";

export const metadata: Metadata = {
  title: "Contacts & Verification | Zoiko Domains",
  description:
    "Keep your domain contact information accurate and complete required verification.",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return [{ domainId: "example-com" }];
}

export default function ContactsVerificationPage() {
  return <ContactsVerificationDashboard />;
}
