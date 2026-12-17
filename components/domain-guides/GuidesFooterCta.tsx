import Image from "next/image";
import Link from "next/link";
import { KEEP_LEARNING_LINKS } from "./data";

export default function GuidesFooterCta() {
  return (
    <>
      {/* 5. Next Step Dark CTA Banner */}
      <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[112px] lg:pb-[64px]">
        <div className="relative isolate mx-auto flex w-full max-w-[1216px] flex-wrap items-end justify-between gap-[26px] overflow-hidden rounded-[32px] bg-[#04182A] px-6 py-10 sm:px-10 sm:py-12 lg:min-h-[297.53px] lg:px-[56px] lg:py-[64px]">
          <Image
            src="/domain-guides/next-step-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(126deg,rgba(4,24,42,0.96)_42%,rgba(4,24,42,0.35)_100%)]"
          />

          <div className="flex max-w-[560px] flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.14em] text-[#3FD3C2] uppercase">
              NEXT STEP
            </p>
            <h2 className="mt-[11px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] !text-white sm:text-[46px] sm:leading-[48.76px]">
              Ready to put your
              <br className="hidden sm:inline" /> knowledge to work?
            </h2>
            <p className="mt-[12px] font-sans text-[17px] leading-[27.9px] font-normal text-[#D9E2E8] sm:text-[18px]">
              Check a name or compare current domain prices.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <Link
              href="/domains/search"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] pt-[13.33px] pb-[13.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236] transition-colors hover:bg-[#5ae0d0]"
            >
              Search domains
            </Link>
            <Link
              href="/domains/pricing"
              className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[20px] pt-[12.33px] pb-[12.67px] font-sans text-[17px] leading-[26.35px] font-bold text-white transition-colors hover:bg-white/10"
            >
              See domain pricing
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Bottom Help & Keep Learning Split Cards */}
      <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[80px] lg:pt-[8px] lg:pb-[88px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-[20px] lg:grid-cols-2">
          {/* Card 1: Need help with your domain? */}
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:h-[303.97px] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="relative h-[220px] bg-[#04182A] sm:h-full">
              <Image
                src="/domain-guides/help-dog.webp"
                alt="A friendly brown dog looking up attentively"
                fill
                sizes="(min-width: 1024px) 252px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start justify-center p-[30px]">
              <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#0B2236]">
                <Image
                  src="/domain-guides/icons/card-help-icon.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                />
              </div>

              <h2 className="mt-[13px] font-display text-[28px] leading-[32.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Need help with your
                <br className="hidden xl:inline" /> domain?
              </h2>

              <p className="mt-[14px] font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                Find help for your specific issue in the
                <br className="hidden xl:inline" /> Help Center.
              </p>

              <Link
                href="https://app.zoikodomains.com/login"
                className="mt-[14px] inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] pt-[11.1px] pb-[11.9px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white transition-colors hover:bg-[#086764]"
              >
                Help Center
              </Link>
            </div>
          </div>

          {/* Card 2: Keep learning */}
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)] sm:h-[303.97px] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="relative h-[220px] bg-[#04182A] sm:h-full">
              <Image
                src="/domain-guides/keep-learning-moss.webp"
                alt="Small mushrooms growing through soft green moss"
                fill
                sizes="(min-width: 1024px) 252px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-[30px]">
              <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#0B2236]">
                <Image
                  src="/domain-guides/icons/card-learning-icon.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                />
              </div>

              <h2 className="mt-[13px] font-display text-[28px] leading-[32.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Keep learning
              </h2>

              <ul className="mt-[14px] flex flex-col gap-[8px]">
                {KEEP_LEARNING_LINKS.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between rounded-[14px] bg-[#F4F8F9] px-[16px] py-[6px] transition-colors hover:bg-[#E7F0F2]"
                    >
                      <div className="flex flex-col">
                        <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                          {item.title}
                        </span>
                        <span className="font-sans text-[14px] leading-[21.7px] font-medium text-[#4A5B6B]">
                          {item.subtitle}
                        </span>
                      </div>
                      <Image
                        src="/domain-guides/icons/list-arrow.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
