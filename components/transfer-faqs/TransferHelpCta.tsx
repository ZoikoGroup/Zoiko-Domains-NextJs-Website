import Image from "next/image";
import Link from "next/link";

export default function TransferHelpCta() {
  return (
    <section className="bg-[#F2F6F8] px-4 pb-16 sm:px-8 lg:px-[112px] lg:pb-[88px]">
      <div className="relative mx-auto w-full max-w-[1216px] overflow-hidden rounded-[30px] bg-[#0B2236]">
        <Image
          src="/transfer-faqs/cta-banner-bg-66cace.webp"
          alt=""
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="object-cover opacity-60"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(4,24,42,0.96)_30%,rgba(4,24,42,0.45)_100%)]"
        />

        <div className="relative z-10 flex flex-col justify-end gap-[28px] px-6 py-12 sm:px-[56px] sm:py-[60px]">
          <div className="flex flex-col gap-[9.45px]">
            <h2 className="font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
              Still need help?
            </h2>
            <p className="font-sans text-[17px] leading-[27.9px] font-normal text-[#C3D2DE] sm:text-[18px]">
              Our support team can look at your situation. Never include an
              <br className="hidden lg:inline" /> authorization code in a message — we won’t ask
              for it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <Link
              href="/contact-support"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors duration-150 hover:bg-[#5ae0d0]"
            >
              Contact Support
            </Link>
            <Link
              href="/help-center"
              className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-white transition-colors duration-150 hover:bg-white/10"
            >
              Help Center
            </Link>
            <Link
              href="/report-a-security-issue"
              className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-white transition-colors duration-150 hover:bg-white/10"
            >
              Report a security concern
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
