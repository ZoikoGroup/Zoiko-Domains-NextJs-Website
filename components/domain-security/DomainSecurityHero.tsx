import Image from "next/image";
import Link from "next/link";
import ManageSecurityButton from "./ManageSecurityButton";
import { HERO_PILLS, SUBNAV_ITEMS } from "./data";

export default function DomainSecurityHero() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8">
        <Image
          src="/domain-security/hero-bg-73085c.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(101deg,rgba(4,24,42,0.94)_29%,rgba(4,24,42,0.55)_62%,rgba(4,24,42,0.25)_100%)]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-2 pt-[26px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[88px]">
          <div className="grid items-center gap-10 lg:min-h-[453.45px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[48px]">
            {/* Left column */}
            <div className="flex flex-col">
              <div className="inline-flex w-fit items-center gap-[10px] rounded-full border border-[#3FD3C2]/40 bg-[rgba(4,24,42,0.5)] px-[15px] py-[9px]">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-[4px] bg-[#3FD3C2] shadow-[0_0_12px_0_rgba(63,211,194,1)]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  Domain security
                </span>
              </div>

              <h1 className="mt-[20px] font-display text-[42px] leading-[1.02] font-extrabold tracking-[-0.04em] !text-white sm:text-[60px] sm:leading-[61.2px]">
                Protect your domain.{" "}
                <span className="bg-[linear-gradient(90deg,#3FD3C2_0%,#BFEDE6_100%)] bg-clip-text text-transparent">
                  Stay
                  <br className="hidden sm:inline" /> in control.
                </span>
              </h1>

              <p className="mt-[21px] max-w-[600px] font-sans text-[17px] leading-[30.4px] font-normal text-[#E1E9EF] sm:text-[19px]">
                Understand the controls that help protect your domain against
                <br className="hidden lg:inline" /> unauthorized transfers, changes and missed
                renewals.
              </p>

              <div className="mt-[23px] flex flex-wrap items-center gap-x-[16px] gap-y-[12px]">
                <ManageSecurityButton variant="hero" />

                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[24px] py-[12.5px] font-sans text-[17px] leading-[26.35px] font-bold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  See domain pricing
                </Link>
              </div>

              <ul className="mt-[19px] flex flex-wrap gap-[10px] pt-[4px]">
                {HERO_PILLS.map((label) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-[8px] rounded-full border border-white/18 bg-white/[0.08] px-[14px] py-[7.8px] font-sans text-[14px] leading-[21.7px] font-semibold text-[#DCE6EE]"
                  >
                    <Image
                      src="/domain-security/icons/icon-pill-check.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Illustrative security overview card */}
            <aside
              aria-label="Illustrative security overview for an example domain"
              className="overflow-hidden rounded-[26px] bg-white/[0.96] shadow-[0_40px_90px_0_rgba(0,0,0,0.35)]"
            >
              {/* Dark card header */}
              <div className="flex items-center justify-between gap-3 bg-[#0B2236] px-[22px] py-[18px]">
                <div className="flex items-center gap-[10px]">
                  <span className="grid h-[36px] w-[36px] shrink-0 place-items-center rounded-[10px] bg-[#3FD3C2]/18">
                    <Image
                      src="/domain-security/icons/icon-aside-shield.svg"
                      alt=""
                      width={18}
                      height={18}
                    />
                  </span>
                  <div className="flex flex-col">
                    <strong className="font-sans text-[15px] leading-[22px] font-bold text-white">
                      Security overview
                    </strong>
                    <span className="font-mono text-[13px] leading-[20.15px] text-[#BFEDE6]">
                      studio.example
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[11px] leading-[17px] tracking-[0.12em] text-[#F2B544] uppercase">
                  EXAMPLE ONLY
                </span>
              </div>

              {/* Rows */}
              <dl className="px-[22px] py-[6px]">
                <div className="flex items-center justify-between gap-3 py-[13px]">
                  <dt className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Transfer lock
                  </dt>
                  <dd className="rounded-full bg-[#E3F4EF] px-[11px] py-[4.6px] font-sans text-[13px] leading-[20.15px] font-extrabold text-[#0A6662]">
                    Enabled (sample)
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#DCE4EA] py-[16.5px]">
                  <dt className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    DNSSEC
                  </dt>
                  <dd className="font-sans text-[14px] leading-[21.7px] text-[#33475A]">
                    Check eligibility (sample)
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#DCE4EA] py-[16.5px]">
                  <dt className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Renewal
                  </dt>
                  <dd className="font-sans text-[14px] leading-[21.7px] text-[#33475A]">
                    Review renewal settings
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#DCE4EA] py-[16.5px]">
                  <dt className="font-sans text-[15px] leading-[23.25px] font-bold text-[#0B2236]">
                    Recent activity
                  </dt>
                  <dd className="text-right font-sans text-[14px] leading-[21.7px] text-[#33475A]">
                    Transfer lock confirmed (example event)
                  </dd>
                </div>
              </dl>

              {/* Card footer */}
              <div className="flex items-center justify-between gap-3 bg-[#F2F6F8] px-[22px] py-[14px]">
                <span className="font-sans text-[14px] leading-[21.7px] text-[#33475A]">
                  View your domain security
                </span>
                <Link
                  href="/security/account-protection"
                  className="font-sans text-[14px] leading-[21.7px] font-bold text-[#0A6662] hover:underline"
                >
                  Secure account →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Sticky On-Page Subnav */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b border-[#E2E9EE] bg-white/94 px-4 backdrop-blur-[10px] sm:px-8 lg:px-[80px]"
      >
        <ol className="no-scrollbar mx-auto flex w-full max-w-[1280px] items-center gap-[6px] overflow-x-auto py-[10px] lg:px-[32px]">
          {SUBNAV_ITEMS.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className="inline-flex items-center gap-[8px] rounded-full px-[14px] py-[8.5px] transition-colors duration-150 hover:bg-[#F2F6F8]"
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
