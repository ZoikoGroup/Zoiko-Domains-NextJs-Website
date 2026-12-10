import Image from "next/image";
import Link from "next/link";
import { STAY_SAFE_ITEMS } from "./data";

export default function ReportAbuseHero() {
  return (
    <section className="relative isolate overflow-x-clip bg-[linear-gradient(165deg,rgba(7,28,44,1)_0%,rgba(11,34,54,1)_73%,rgba(18,59,74,1)_100%)] px-4 sm:px-8">
      {/* Top-left radial ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_8%_0%,rgba(63,211,194,0.16)_0%,rgba(63,211,194,0)_60%)]"
      />

      <div className="mx-auto flex w-full max-w-[1376px] flex-col px-2 pt-[22px] pb-14 sm:px-6 lg:px-[48px] lg:pb-[64px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[257.8px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[40px]">
          {/* Left Hero Column */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-[8px] rounded-full border border-[rgba(63,211,194,0.35)] bg-[rgba(63,211,194,0.12)] px-[15px] py-[8px]">
              <Image
                src="/report-abuse/icons/hero-badge-shield.svg"
                alt=""
                width={15}
                height={15}
                className="shrink-0"
              />
              <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.16em] text-[#3FD3C2] uppercase">
                TRUST &amp; SAFETY
              </span>
            </div>

            <h1 className="mt-[17px] font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] !text-white sm:text-[48px] sm:leading-[50.88px]">
              Report suspected domain abuse
            </h1>

            <p className="mt-[18px] max-w-[620px] pb-[0.58px] font-sans text-[17px] leading-[27px] font-normal text-[#D9E2E8] sm:text-[19px] sm:leading-[30.4px]">
              Tell us about a domain you believe is being used to cause harm. No
              <br className="hidden xl:inline" /> account is needed.
            </p>

            <div className="mt-[18px] flex flex-wrap items-center gap-x-[22px] gap-y-[12px]">
              <Link
                href="#abuse-form"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[28px] pt-[13.33px] pb-[13.67px] font-sans text-[17px] leading-[26.35px] font-extrabold text-[#0B2236]"
              >
                Report abuse
              </Link>

              <Link
                href="/help-center"
                className="inline-flex items-center gap-[8px] pt-[11.09px] pb-[11.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4"
              >
                <span>Get help with a different issue</span>
                <Image
                  src="/report-abuse/icons/hero-arrow-right.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>

          {/* Right Stay Safe Caution Aside */}
          <aside className="flex flex-col items-stretch gap-[12px] rounded-[24px] bg-[#FFF6E6] p-[22px] shadow-[0_30px_60px_0_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-[8px]">
              <Image
                src="/report-abuse/icons/stay-safe-header.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0"
              />
              <h2 className="font-sans text-[18px] leading-[27.9px] font-extrabold text-[#4A2E00]">
                Stay safe while reporting
              </h2>
            </div>

            <ul className="flex flex-col gap-[10px]">
              {STAY_SAFE_ITEMS.map((item) => (
                <li key={item.icon} className="flex items-start gap-[10px]">
                  <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] bg-[#F2B544]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={17}
                      height={17}
                      className="shrink-0"
                    />
                  </span>
                  <p
                    className={`font-sans text-[15px] leading-[21.75px] text-[#4A2E00] ${
                      item.bold ? "font-bold" : "font-normal"
                    }`}
                  >
                    {item.text.split("\n").map((line, i, arr) => (
                      <span key={line}>
                        {line}
                        {i < arr.length - 1 && (
                          <>
                            <br className="hidden xl:inline" />{" "}
                          </>
                        )}
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
