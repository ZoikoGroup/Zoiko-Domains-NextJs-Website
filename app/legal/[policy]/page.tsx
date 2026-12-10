import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocPage from "@/components/templates/LegalDocPage";
import { LEGAL_DOCS } from "@/lib/legalDocs";

type Props = { params: Promise<{ policy: string }> };

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((policy) => ({ policy }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { policy } = await params;
  const doc = LEGAL_DOCS[policy];
  if (!doc) return { title: "Legal Policy" };
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalPolicyRoute({ params }: Props) {
  const { policy } = await params;
  const doc = LEGAL_DOCS[policy];
  if (!doc) notFound();

  return (
    <LegalDocPage
      title={doc.title}
      description={doc.description}
      effectiveDate={doc.effectiveDate}
      sections={doc.sections}
    />
  );
}
