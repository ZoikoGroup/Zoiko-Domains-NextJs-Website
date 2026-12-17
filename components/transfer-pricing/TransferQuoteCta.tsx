import Image from "next/image";
import Link from "next/link";

export default function TransferQuoteCta() {
  return (
    <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[112px] lg:pb-[88px]">
      <div className="relative mx-auto w-full max-w-[1216px] overflow-hidden rounded-[32px] bg-[#0B2236]">
        <Image
          src="/transfer-pricing/cta-banner-bg-79c761.webp"
          alt=""
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(104deg,rgba(4,24,42,0.94)_24%,rgba(4,24,42,0.35)_100%)]"
        />

        <div className="relative z-10 grid items-end gap-[32px] px-6 py-12 sm:px-[56px] sm:py-[72px] lg:grid-cols-[minmax(0,1fr)_347px]">
          <div className="flex flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
              Have a domain in mind?
            </p>
            <h2 className="mt-[12px] font-display text-[34px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[48px] sm:leading-[50.4px]">
              Get a current quote for
              <br className="hidden sm:inline" /> your exact name.
            </h2>
            <p className="mt-[12px] font-sans text-[17px] leading-[27.9px] font-normal text-[#D9E2E8] sm:text-[18px]">
              Eligibility checks the name, current fee, tax, renewal and term
              <br className="hidden lg:inline" /> effect. You can stop at any point.
            </p>

            <div className="mt-[20px]">
              <Link
                href="/domains/transfer"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
              >
                Check transfer eligibility
              </Link>
            </div>
          </div>

          <aside className="flex flex-col gap-[6px] rounded-[22px] border border-white/18 bg-[rgba(8,32,54,0.6)] p-[23px] backdrop-blur-[14px]">
            <p className="pb-[6px] font-sans text-[18px] leading-[27.9px] font-extrabold text-white">
              Already started?
            </p>

            <Link
              href="https://app.zoikodomains.com/login"
              className="group flex items-center justify-between gap-2 border-b border-white/14 py-[11.5px]"
            >
              <span className="font-sans text-[16px] leading-[24.8px] font-bold text-white underline underline-offset-4">
                Track a transfer
              </span>
              <span className="flex items-center gap-[8px]">
                <span className="font-sans text-[13px] leading-[20.15px] font-semibold text-[#BFEDE6] underline underline-offset-4">
                  Sign in
                </span>
                <Image
                  src="/transfer-pricing/icons/icon-arrow-white.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </Link>

            <Link
              href="/resources/guides/domain-transfer"
              className="group flex items-center justify-between gap-2 border-b border-white/14 py-[11.5px]"
            >
              <span className="font-sans text-[16px] leading-[24.8px] font-bold text-white underline underline-offset-4">
                Read the transfer guide
              </span>
              <Image
                src="/transfer-pricing/icons/icon-arrow-white.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/help/categories/transfers"
              className="group flex items-center justify-between gap-2 py-[11.5px]"
            >
              <span className="font-sans text-[16px] leading-[24.8px] font-bold text-white underline underline-offset-4">
                Transfer FAQs
              </span>
              <Image
                src="/transfer-pricing/icons/icon-arrow-white.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
