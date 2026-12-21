import Image from "next/image";
import Link from "next/link";
import ManageDnssecButton from "./ManageDnssecButton";
import { HERO_CHAIN_LIST, HERO_PILLS, SUBNAV_ITEMS } from "./data";

export default function DnssecHero() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8">
        {/* Radial teal glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[300px] -left-[260px] -z-10 h-[720px] w-[720px] rounded-[360px] bg-[radial-gradient(circle_at_50%_50%,rgba(63,211,194,0.22)_0%,rgba(63,211,194,0)_65%)]"
        />
        {/* Subtle radial dot overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:24px_24px]"
        />

        <div className="mx-auto w-full max-w-[1376px] px-2 pt-[26px] pb-16 sm:px-6 lg:px-[48px] lg:pb-[80px]">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[48px]">
            {/* Left column */}
            <div className="flex flex-col">
              <div className="inline-flex w-fit items-center gap-[10px] rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-[4px] bg-[#3FD3C2] shadow-[0_0_12px_0_rgba(63,211,194,1)]"
                />
                <span className="font-mono text-[13.5px] leading-[20.93px] font-semibold tracking-[0.16em] text-[#3FD3C2] uppercase">
                  DNS security · DNSSEC
                </span>
              </div>

              <h1 className="mt-[20px] font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] !text-white sm:text-[66px] sm:leading-[66px]">
                Protect your domain
                <br />
                with{" "}
                <span className="bg-[linear-gradient(90deg,#3FD3C2_0%,#BFEDE6_100%)] bg-clip-text text-transparent">
                  DNSSEC.
                </span>
              </h1>

              <p className="mt-[21px] max-w-[580px] font-sans text-[17px] leading-[30.4px] font-normal text-[#E1E9EF] sm:text-[19px]">
                DNSSEC helps validating resolvers confirm that signed DNS
                <br className="hidden lg:inline" /> information is authentic and has not been
                altered.
              </p>

              <div className="mt-[23px] flex flex-wrap items-center gap-x-[16px] gap-y-[12px]">
                <ManageDnssecButton />

                <Link
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[24px] py-[12.5px] font-sans text-[17px] leading-[26.35px] font-bold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  Learn how it works
                </Link>
              </div>

              <ul className="mt-[19px] flex flex-wrap gap-[10px] pt-[4px]">
                {HERO_PILLS.map((pill) => (
                  <li
                    key={pill.label}
                    className="inline-flex items-center gap-[8px] rounded-full border border-white/18 bg-white/[0.08] px-[14px] py-[7.8px] font-sans text-[14px] leading-[21.7px] font-semibold text-[#DCE6EE]"
                  >
                    <Image
                      src={pill.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span>{pill.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Photo collage + floating Chain of Trust card */}
            <div className="relative">
              <div className="grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] grid-rows-[165px_165px] gap-[14px] sm:grid-rows-[240px_240px]">
                <figure className="relative row-span-2 overflow-hidden rounded-[28px]">
                  <Image
                    src="/dnssec/hero-hiker.webp"
                    alt="A hiker standing on a mountain summit above the clouds"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 26vw, 55vw"
                    className="object-cover"
                  />
                </figure>

                <figure className="relative overflow-hidden rounded-[28px]">
                  <Image
                    src="/dnssec/hero-mountain-790353.webp"
                    alt="A wide mountain panorama under a clear sky"
                    fill
                    priority
                    sizes="(min-width: 1024px) 18vw, 40vw"
                    className="object-cover"
                  />
                </figure>

                <figure className="relative overflow-hidden rounded-[28px]">
                  <Image
                    src="/dnssec/hero-canyon.webp"
                    alt="Light falling into a narrow slot canyon"
                    fill
                    priority
                    sizes="(min-width: 1024px) 18vw, 40vw"
                    className="object-cover"
                  />
                </figure>
              </div>

              {/* Floating Chain of Trust illustration card */}
              <div
                aria-label="Illustrative chain of trust: Root, then TLD, then a DS record that matches your DNSKEY, then a validating resolver. Not your domain’s live status."
                className="mt-4 flex flex-col gap-[10px] rounded-[22px] border border-white/22 bg-[rgba(8,32,54,0.7)] p-[17px] shadow-[0_30px_70px_0_rgba(0,0,0,0.4)] backdrop-blur-[16px] lg:absolute lg:top-[262.19px] lg:-left-[28px] lg:mt-0 lg:w-[334px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11.5px] leading-[17.83px] font-normal tracking-[0.12em] text-[#3FD3C2]">
                    CHAIN OF TRUST
                  </span>
                  <span className="font-mono text-[11.5px] leading-[17.83px] font-normal tracking-[0.12em] text-[#B9C7D2]">
                    ILLUSTRATIVE
                  </span>
                </div>

                <ol className="flex flex-col">
                  {HERO_CHAIN_LIST.map((item, idx) => (
                    <li
                      key={item.step}
                      className="relative flex items-center gap-[10px] py-[6px]"
                    >
                      {idx > 0 && (
                        <span
                          aria-hidden
                          className="absolute -top-[6px] left-[11px] h-[12px] w-[2px] bg-[linear-gradient(180deg,#3FD3C2_0%,rgba(63,211,194,0.3)_100%)]"
                        />
                      )}
                      <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2]/18 font-mono text-[11px] leading-[17px] font-bold text-[#3FD3C2] shadow-[0_0_14px_0_rgba(63,211,194,0.45)]">
                        {item.step}
                      </span>
                      <span className="font-sans text-[14px] leading-[21.7px] font-bold text-white">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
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
