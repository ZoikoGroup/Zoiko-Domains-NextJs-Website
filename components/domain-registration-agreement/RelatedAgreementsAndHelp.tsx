import Image from "next/image";
import Link from "next/link";
import { RELATED_AGREEMENTS } from "./data";

export default function RelatedAgreementsAndHelp() {
  return (
    <>
      {/* Section: Related agreements */}
      <section
        id="related-agreements"
        className="scroll-mt-20 border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[64px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[8px] px-2 sm:px-6 lg:px-[40px]">
          <div className="flex items-center gap-[10px]">
            <span className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" />
            <span className="font-mono text-[12.5px] leading-[1.6] font-bold tracking-[0.16em] text-[#1748A8] uppercase">
              Read alongside this agreement
            </span>
          </div>

          <h2 className="font-display text-[28px] leading-[1.4] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
            Related agreements
          </h2>

          <div className="grid grid-cols-1 gap-[16px] pt-[16px] md:grid-cols-2 lg:grid-cols-3">
            {RELATED_AGREEMENTS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-[14px] rounded-[18px] border border-[#E5EAE0] bg-white p-[20px] transition-all duration-150 hover:border-[#C9D5DE] hover:shadow-[0_10px_28px_rgba(11,34,54,0.06)]"
              >
                <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                  <Image src={item.icon} alt="" width={24} height={24} aria-hidden />
                </span>

                <div className="flex flex-1 flex-col gap-[4px]">
                  <h3 className="font-sans text-[17px] leading-[1.35] font-bold text-[#0B2236] group-hover:text-[#1748A8]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.55] text-[#475668]">
                    {item.description}
                  </p>
                </div>

                <Image
                  src="/domain-registration-agreement/icons/icon-arrow-external-muted.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden
                  className="mt-1 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section: T08 Help */}
      <section className="bg-[#F5F7F4] px-4 pb-16 sm:px-8 lg:px-[120px] lg:pb-[64px] print:hidden">
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-[18px_24px] overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-[28px] py-[26px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-[60px] right-[-40px] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
          />

          <div className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
            <Image
              src="/domain-registration-agreement/icons/icon-help-question.svg"
              alt=""
              width={26}
              height={26}
              aria-hidden
            />
          </div>

          <div className="relative z-10 flex min-w-[240px] flex-1 flex-col gap-[3px]">
            <h2 className="font-display text-[20px] leading-[1.4] font-extrabold !text-white sm:text-[22px]">
              Questions about your registration terms?
            </h2>
            <p className="font-sans text-[15px] leading-[1.6] text-[#D5DFEA]">
              Our support team can tell you which agreement and registry rules apply to your domain.
              They can’t give legal advice.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-[10px]">
            <Link
              href="/contact"
              className="inline-flex h-[46px] items-center justify-center gap-[10px] rounded-[12px] bg-[#D8F21C] px-[20px] font-sans text-[15.5px] font-bold text-[#141A16] transition-colors hover:bg-[#c9e312]"
            >
              <span>Contact support</span>
              <Image
                src="/domain-registration-agreement/icons/icon-arrow-right-dark.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
            </Link>
            <Link
              href="/help"
              className="inline-flex h-[46px] items-center justify-center rounded-[12px] border-[1.5px] border-white/60 px-[20px] font-sans text-[15.5px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Visit Help Center
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
