import type { Metadata } from "next";
import ContactsVerificationDashboard from "@/components/contacts-verification/ContactsVerificationDashboard";

export const metadata: Metadata = {
  title: "Contacts & Verification | Zoiko Domains",
  description:
    "Keep your domain contact information accurate and complete required verification.",
};

export default function ContactsVerificationPage() {
  return <ContactsVerificationDashboard />;
}
