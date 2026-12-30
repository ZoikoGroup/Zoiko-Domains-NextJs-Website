import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import TransferDomainHero from "@/components/transfer-a-domain/TransferDomainHero";
import TransferDomainStepsAndFaq from "@/components/transfer-a-domain/TransferDomainStepsAndFaq";

export const metadata: Metadata = withSeo("/domains/transfer", {
  title: "Transfer a Domain | Zoiko Domains",
  description:
    "Check whether your domain can be transferred, review the requirements and follow its progress.",
  alternates: { canonical: "/domains/transfer" },
});

export default function TransferADomainPage() {
  return (
    <>
      <TransferDomainHero />
      <TransferDomainStepsAndFaq />
    </>
  );
}
