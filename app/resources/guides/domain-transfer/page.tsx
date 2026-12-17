import type { Metadata } from "next";
import Link from "next/link";
import TransferGuideHero from "@/components/transfer-guide/TransferGuideHero";
import TransferGuideSidebar from "@/components/transfer-guide/TransferGuideSidebar";
import TransferGuideRulesAndPrep from "@/components/transfer-guide/TransferGuideRulesAndPrep";
import TransferGuideContinuityAndFaq from "@/components/transfer-guide/TransferGuideContinuityAndFaq";

export const metadata: Metadata = {
  title: "Transfer Guide | Zoiko Domains",
  description:
    "Move your domain registration with a clear understanding of the requirements, costs and next steps.",
  alternates: { canonical: "/resources/guides/domain-transfer" },
};

export default function TransferGuidePage() {
  return (
    <>
      <TransferGuideHero />

      {/* Main Guide Body with Left Sticky Navigation + Right Guide Sections */}
      <div className="bg-[#F2F6F8] px-4 pb-6 pt-16 sm:px-8">
        <div className="mx-auto grid max-w-[1376px] gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <TransferGuideSidebar />
          <article>
            <TransferGuideRulesAndPrep />
            <TransferGuideContinuityAndFaq />
          </article>
        </div>
      </div>

      {/* Bottom Ready to transfer CTA */}
      <section className="bg-[#F2F6F8] px-4 pb-[88px] pt-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B2236] px-7 py-12 sm:px-14 sm:py-[72px]">
            <img
              src="/transfer-guide/cta-ready-transfer.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(112deg, rgba(4, 24, 42, 0.94) 30%, rgba(4, 24, 42, 0.3) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
              <div className="max-w-[620px]">
                <h2 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-[48px]">
                  Ready to transfer?
                </h2>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#E2E9EE]">
                  Check whether your domain can be transferred. You’ll see a
                  current quote before anything is charged.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/domains/transfer"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[17px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Check transfer eligibility
                </Link>
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Get help
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
