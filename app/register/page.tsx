import type { Metadata } from "next";
import FormFlowPage from "@/components/templates/FormFlowPage";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Zoiko Domains account to register, transfer, and manage domains.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <FormFlowPage
      eyebrow="Account"
      crumbs={[{ label: "Create Account" }]}
      title="Create your Zoiko Domains account"
      description="Set up your account with a verified email address. You can add passkeys or MFA right after sign-up."
      notice="Protected by single-use email verification and step-up authentication for sensitive domain changes."
      fields={[
        { name: "fullName", label: "Full name", placeholder: "Alex Morgan", required: true },
        { name: "email", label: "Email address", type: "email", placeholder: "alex@example.com", required: true },
        { name: "password", label: "Password", type: "password", placeholder: "At least 12 characters", required: true },
      ]}
      submitLabel="Create account"
      successTitle="Verify your email"
      successMessage="We've sent a single-use verification link to your email address. Follow the link to activate your account."
      nextAction={{ label: "Continue to verification", href: "https://app.zoikodomains.com/login" }}
      secondaryLink={{ label: "Already have an account? Sign in", href: "https://app.zoikodomains.com/login" }}
    />
  );
}
