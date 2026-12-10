import type { Metadata } from "next";
import SignInExperience from "@/components/sign-in/SignInExperience";

export const metadata: Metadata = {
  title: "Sign in | Zoiko Domains",
  description:
    "Sign in, register, or reset your password to manage domains in Zoiko Domains.",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return <SignInExperience />;
}
