import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormFlowPage, { type FormFlowProps } from "@/components/templates/FormFlowPage";

type Props = { params: Promise<{ step: string }> };

const AUTH_STEPS: Record<string, FormFlowProps> = {
  "verify-email": {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "Verify Email" }],
    title: "Verify your email address",
    description: "Enter your verification code or request a fresh single-use verification link.",
    fields: [{ name: "code", label: "Verification code", placeholder: "Enter 6-digit code", required: true }],
    submitLabel: "Verify email",
    successTitle: "Email verified",
    successMessage: "Your email address is verified. You can now sign in to your account.",
    nextAction: { label: "Sign in", href: "/login" },
    secondaryLink: { label: "Resend verification", href: "/auth/resend-verification" },
  },
  "resend-verification": {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "Resend Verification" }],
    title: "Resend verification email",
    description: "Enter the email address associated with your account to receive a new verification link.",
    fields: [{ name: "email", label: "Email address", type: "email", placeholder: "you@example.com", required: true }],
    submitLabel: "Send verification email",
    successTitle: "Verification link sent",
    successMessage: "If an unverified account exists for that email, a fresh single-use link has been sent.",
    nextAction: { label: "Back to Sign in", href: "/login" },
  },
  "forgot-password": {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "Forgot Password" }],
    title: "Reset your password",
    description: "Enter your account email and we will send a single-use password reset link.",
    fields: [{ name: "email", label: "Account email", type: "email", placeholder: "you@example.com", required: true }],
    submitLabel: "Send reset link",
    successTitle: "Check your inbox",
    successMessage: "If an account matches that email, a single-use reset link is on the way.",
    nextAction: { label: "Back to Sign in", href: "/login" },
    secondaryLink: { label: "Account recovery", href: "/auth/recovery" },
  },
  "reset-password": {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "Reset Password" }],
    title: "Choose a new password",
    description: "Use a strong, unique password for your Zoiko Domains account.",
    fields: [
      { name: "password", label: "New password", type: "password", placeholder: "At least 12 characters", required: true },
      { name: "confirmPassword", label: "Confirm new password", type: "password", placeholder: "Re-enter password", required: true },
    ],
    submitLabel: "Update password",
    successTitle: "Password updated",
    successMessage: "Your password has been updated. Please sign in with your new credentials.",
    nextAction: { label: "Sign in", href: "/login" },
  },
  mfa: {
    eyebrow: "Security",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "MFA Challenge" }],
    title: "Two-factor verification",
    description: "Enter the 6-digit code from your authenticator app or use a backup recovery code.",
    fields: [{ name: "otp", label: "Authentication code", placeholder: "123456", required: true }],
    submitLabel: "Verify & continue",
    successTitle: "Verification complete",
    successMessage: "Your session has been verified.",
    nextAction: { label: "Go to Account", href: "/account" },
    secondaryLink: { label: "Use recovery challenge", href: "/auth/recovery" },
  },
  recovery: {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign in", href: "/login" }, { label: "Account Recovery" }],
    title: "Account recovery challenge",
    description: "Lost access to your MFA device? Start a verified account recovery request.",
    fields: [
      { name: "email", label: "Account email", type: "email", placeholder: "you@example.com", required: true },
      { name: "backupCode", label: "Recovery code (optional)", placeholder: "XXXX-XXXX" },
    ],
    submitLabel: "Continue recovery",
    successTitle: "Recovery request initiated",
    successMessage: "Follow the instructions sent to your verified recovery contact.",
    nextAction: { label: "Back to Sign in", href: "/login" },
    secondaryLink: { label: "Contact Support", href: "/contact" },
  },
  "session-expired": {
    eyebrow: "Session",
    crumbs: [{ label: "Session Expired" }],
    title: "Your session has expired",
    description: "For your security, inactive sessions expire automatically. Sign in again to continue.",
    fields: [{ name: "email", label: "Email address", type: "email", placeholder: "you@example.com", required: true }],
    submitLabel: "Continue to Sign in",
    successTitle: "Redirecting to sign in",
    successMessage: "Please sign in with your credentials to resume.",
    nextAction: { label: "Sign in", href: "/login" },
  },
  "signed-out": {
    eyebrow: "Session",
    crumbs: [{ label: "Signed Out" }],
    title: "You have signed out",
    description: "Your session has been closed cleanly.",
    fields: [],
    submitLabel: "Sign back in",
    successTitle: "Ready to sign in",
    successMessage: "Continue to the sign-in page whenever you are ready.",
    nextAction: { label: "Sign in", href: "/login" },
    secondaryLink: { label: "Return home", href: "/" },
  },
  "accept-invitation": {
    eyebrow: "Team Access",
    crumbs: [{ label: "Accept Invitation" }],
    title: "Accept workspace invitation",
    description: "Confirm your email to join an organization's Zoiko Domains workspace.",
    fields: [{ name: "inviteCode", label: "Invitation token", placeholder: "Paste invitation code", required: true }],
    submitLabel: "Accept invitation",
    successTitle: "Invitation accepted",
    successMessage: "You now have access to the shared workspace.",
    nextAction: { label: "Open Account", href: "/account" },
  },
  callback: {
    eyebrow: "Identity",
    crumbs: [{ label: "Sign-in Callback" }],
    title: "Completing sign-in",
    description: "Exchanging your single-use authentication token securely.",
    fields: [],
    submitLabel: "Continue to Account",
    successTitle: "Signed in",
    successMessage: "Your session is active.",
    nextAction: { label: "Go to Account", href: "/account" },
  },
};

export function generateStaticParams() {
  return Object.keys(AUTH_STEPS).map((step) => ({ step }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step } = await params;
  const cfg = AUTH_STEPS[step];
  return {
    title: cfg ? cfg.title : "Authentication",
    robots: { index: false, follow: false },
  };
}

export default async function AuthStepPage({ params }: Props) {
  const { step } = await params;
  const cfg = AUTH_STEPS[step];
  if (!cfg) notFound();
  return <FormFlowPage {...cfg} />;
}
