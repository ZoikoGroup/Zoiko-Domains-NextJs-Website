import Image from "next/image";
import Link from "next/link";
import ManagePrivacyButton from "./ManagePrivacyButton";
import {
  HERO_SAMPLE_RECORD_ROWS,
  HERO_TRUST_ITEMS,
  PAGE_NAV_ITEMS,
  type PrivacyRecordTone,
} from "./data";

function getToneClasses(tone: PrivacyRecordTone): string {
  switch (tone) {
    case "dark":
      return "bg-[#0B2236] text-white";
    case "teal":
      return "bg-[#E3F4EF] text-[#0A6662]";
    case "muted":
    default:
      return "bg-[#EEF2F5] text-[#33475A]";
  }
}

export default function DomainPrivacyHero() {
  return (
    <>
      <section className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,rgba(234,245,244,1)_0%,rgba(247,250,251,1)_100%)] px-4 sm:px-8">
        {/* Decorative ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[406px] -left-[240px] -z-10 h-[640px] w-[640px] rounded-[320px] bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.28)_0%,rgba(63,211,194,0)_65%)]"
        />

        <div className="mx-auto flex w-full max-w-[1376px] flex-col px-2 pt-[26px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[80px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[600px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[48px]">
            {/* Left content column */}
            <div className="flex flex-col items-start">
              <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[14px] py-[8px] shadow-[0_0_0_1px_rgba(191,227,222,1)]">
                <span
                  aria-hidden
                  className="h-[8px] w-[8px] rounded-[4px] bg-[#0A7C78]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-bold tracking-[0.16em] text-[#0A6662] uppercase">
                  Domain privacy
                </span>
              </div>

              <h1 className="mt-[21.92px] font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0B2236] sm:text-[48px] lg:text-[56px] lg:leading-[58.24px]">
                <span className="text-[#0B2236]">Understand and manage</span>
                <br className="hidden lg:inline" />{" "}
                <span className="text-[#0A7C78]">domain privacy.</span>
              </h1>

              <p className="mt-[20.8px] max-w-[600px] pb-[0.59px] font-sans text-[17px] leading-[27px] font-normal text-[#33475A] sm:text-[18px] sm:leading-[28.8px]">
                Your domain registration requires accurate information. Learn
                what
                <br className="hidden min-[1400px]:inline" /> may appear in
                public registration records and which privacy options
                <br className="hidden min-[1400px]:inline" /> may be available
                for your extension.
              </p>

              <div className="mt-[22.6px] flex flex-wrap items-center gap-x-[22px] gap-y-[12px]">
                <ManagePrivacyButton variant="hero" />

                <Link
                  href="#check-eligibility"
                  className="inline-flex items-center gap-[8px] pt-[10.33px] pb-[10.67px] font-sans text-[17px] leading-[26.35px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                >
                  <span>Check privacy eligibility</span>
                  <Image
                    src="/domain-privacy/icons/hero-arrow-down.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                </Link>
              </div>

              <ul className="mt-[22px] flex flex-wrap items-center gap-x-[22px] gap-y-[10px]">
                {HERO_TRUST_ITEMS.map((item) => (
                  <li key={item.label} className="flex items-center gap-[8px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                    <span className="font-sans text-[15px] leading-[23.25px] font-semibold text-[#33475A]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right visual collage + sample registration record card */}
            <div className="relative flex flex-col gap-6 lg:block lg:h-[600px] lg:w-full">
              {/* Top-right sheer curtain photo */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-[32px] bg-[#04182A] shadow-[0_30px_70px_0_rgba(11,34,54,0.2)] sm:h-[360px] lg:absolute lg:top-0 lg:right-0 lg:h-[420px] lg:w-[420.92px]">
                <Image
                  src="/domain-privacy/hero-curtain.webp"
                  alt="Sunlight filtering through a sheer curtain"
                  fill
                  priority
                  sizes="(min-width: 1024px) 421px, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Bottom-left gabled houses accent photo */}
              <div className="relative hidden overflow-hidden rounded-[24px] border-[5px] border-white bg-white shadow-[0_20px_50px_0_rgba(11,34,54,0.2)] lg:absolute lg:top-[390px] lg:left-[-9.99px] lg:block lg:h-[210px] lg:w-[225.59px]">
                <Image
                  src="/domain-privacy/hero-houses-26a67b.webp"
                  alt="Gabled houses with small windows"
                  fill
                  priority
                  sizes="226px"
                  className="object-cover"
                />
              </div>

              {/* Floating registration record illustration card */}
              <aside
                aria-label="Illustrative registration record — not real data"
                className="relative z-10 overflow-hidden rounded-[22px] bg-[rgba(255,255,255,0.97)] shadow-[0_30px_70px_0_rgba(11,34,54,0.25)] lg:absolute lg:top-[96px] lg:left-0 lg:w-[330px]"
              >
                <div className="flex items-center justify-between bg-[#0B2236] px-[16px] py-[14px]">
                  <div className="flex flex-col">
                    <span className="font-sans text-[14px] leading-[21.7px] font-bold text-white">
                      Registration record
                    </span>
                    <span className="font-mono text-[12.5px] leading-[19.38px] font-normal text-[#BFEDE6]">
                      studio.example
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] leading-[16.27px] font-normal tracking-[0.12em] text-[#F2B544] uppercase">
                    ILLUSTRATION
                  </span>
                </div>

                <dl className="flex flex-col px-[16px] pt-[4px] pb-[10px]">
                  {HERO_SAMPLE_RECORD_ROWS.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`flex items-center justify-between py-[9px] ${
                        idx > 0 ? "border-t border-[#EEF2F5]" : ""
                      }`}
                    >
                      <dt className="font-sans text-[13.5px] leading-[20.93px] font-bold text-[#0B2236]">
                        {row.label}
                      </dt>
                      <dd
                        className={`rounded-full px-[9px] pt-[2.5px] pb-[2.88px] font-sans text-[12.5px] leading-[19.38px] font-bold ${getToneClasses(
                          row.tone
                        )}`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="bg-[#F2F6F8] px-[16px] py-[10px]">
                  <p className="font-sans text-[12.5px] leading-[19.38px] font-normal text-[#4A5B6B]">
                    Records vary by source, policy and extension. No
                    <br className="hidden lg:inline" /> contact data shown.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky on-this-page sub-navigation */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b border-[#E2E9EE] bg-[rgba(255,255,255,0.94)] px-4 backdrop-blur-[10px] sm:px-8 lg:px-[80px]"
      >
        <ol className="mx-auto flex w-full max-w-[1280px] items-center gap-[6px] overflow-x-auto px-2 py-[10px] sm:px-[32px]">
          {PAGE_NAV_ITEMS.map((item) => (
            <li key={item.num} className="shrink-0">
              <Link
                href={item.href}
                className="flex items-center gap-[8px] rounded-full px-[14px] pt-[7.76px] pb-[9.24px] transition-colors hover:bg-[#EEF2F5]"
              >
                <span className="font-mono text-[12px] leading-[18.6px] font-bold text-[#0A7C78]">
                  {item.num}
                </span>
                <span className="font-sans text-[14.5px] leading-[22.48px] font-bold text-[#0B2236]">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
