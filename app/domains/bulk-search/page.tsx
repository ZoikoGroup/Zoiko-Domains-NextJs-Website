import type { Metadata } from "next";
import BulkSearchExperience from "@/components/bulk-search/BulkSearchExperience";
import WhatBulkSearchDoes from "@/components/bulk-search/WhatBulkSearchDoes";
import HowBulkSearchWorks from "@/components/bulk-search/HowBulkSearchWorks";
import WhoItHelps from "@/components/bulk-search/WhoItHelps";
import WhatResultsMean from "@/components/bulk-search/WhatResultsMean";
import BulkSearchFaq from "@/components/bulk-search/BulkSearchFaq";
import KeepExploringCta from "@/components/bulk-search/KeepExploringCta";

export const metadata: Metadata = {
  title: "Bulk Domain Search",
  description:
    "Check several domain names at once. Review availability and prices before choosing what to add to your cart.",
  alternates: { canonical: "/domains/bulk-search" },
};

export default function BulkSearchPage() {
  return (
    <>
      <BulkSearchExperience />
      <WhatBulkSearchDoes />
      <HowBulkSearchWorks />
      <WhoItHelps />
      <WhatResultsMean />
      <BulkSearchFaq />
      <KeepExploringCta />
    </>
  );
}
