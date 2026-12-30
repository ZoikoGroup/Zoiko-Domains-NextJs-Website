import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import EmailHeroAndSteps from "@/components/connect-business-email/EmailHeroAndSteps";
import EmailReadinessDnsAndFaq from "@/components/connect-business-email/EmailReadinessDnsAndFaq";

export const metadata: Metadata = withSeo("/features/email-forwarding", {
  title: "Connect to Business Email",
  description:
    "Connect your domain to a compatible email service, get mailboxes ready before switching, and review MX, SPF, DKIM, and DMARC records.",
  alternates: { canonical: "/features/email-forwarding" },
});

export default function ConnectBusinessEmailPage() {
  return (
    <main>
      <EmailHeroAndSteps />
      <EmailReadinessDnsAndFaq />
    </main>
  );
}
