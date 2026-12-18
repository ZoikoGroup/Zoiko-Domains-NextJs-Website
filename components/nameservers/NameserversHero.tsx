"use client";

import Link from "next/link";
import {
  HERO_DELEGATION_PATH,
  HERO_TRUST_CHECKS,
  ON_PAGE_ANCHORS,
} from "./data";

export default function NameserversHero() {
  return (
    <>
      <section
        className="relative overflow-hidden px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(180deg, rgba(234, 245, 244, 1) 0%, rgba(247, 250, 251, 1) 100%)",
        }}
      >
        {/* Top-Right Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[260px] right-[-80px] h-[640px] w-[640px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(63, 211, 194, 0.3) 0%, rgba(63, 211, 194, 0) 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 py-12 sm:px-12 lg:py-[50px]">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left Editorial Hero Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-[14px] py-[8px] shadow-[0_0_0_1px_#BFE3DE]">
                <span className="h-2 w-2 rounded-full bg-[#0A7C78]" />
                <span className="font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#0A6662]">
                  Guide · Nameservers
                </span>
              </span>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0B2236] sm:text-[54px] xl:text-[62px]">
                Understand and
                <br />
                manage your
                <br />
                domain’s
                <br />
                <span className="text-[#0A7C78]">nameservers.</span>
              </h1>

              <p className="mt-5 max-w-[580px] text-[17px] leading-[1.6] text-[#33475A] sm:text-[19px]">
                Nameservers tell the internet where to find your domain’s DNS
                information. Learn how to prepare a change and manage eligible
                domains securely.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-7 py-3.5 text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  Manage nameservers
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 py-2.5 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
                >
                  <span>Find your domain</span>
                  <img
                    src="/nameservers/icons/icon-arrow-right-teal.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2.5">
                {HERO_TRUST_CHECKS.map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <img
                      src="/nameservers/icons/icon-check-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[15px] font-semibold text-[#33475A]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Photographic Delegation Diagram Card */}
            <figure className="relative min-h-[500px] overflow-hidden rounded-[36px] shadow-[0_40px_90px_0_rgba(11,34,54,0.25)] sm:min-h-[583px]">
              <img
                src="/nameservers/hero-delegation-road.webp"
                alt="A road winding through a green mountain valley"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0) 30%, rgba(4, 24, 42, 0.78) 100%)",
                }}
              />

              <figcaption className="relative z-10 inline-block ml-[22px] mt-[22px] rounded-full bg-white/92 px-3 py-1.5 text-[13px] font-bold text-[#0B2236]">
                How a lookup finds your DNS
              </figcaption>

              <ol
                aria-label="Example delegation path"
                className="relative z-10 mt-auto flex flex-col gap-2 px-[22px] pb-[22px] pt-44 sm:pt-60"
              >
                {HERO_DELEGATION_PATH.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-[16px] border border-white/20 bg-[#04182A]/65 px-[15px] py-[13px] backdrop-blur-[12px]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#3FD3C2]/18">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold leading-[1.55] text-[#DCE6EE]">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-[13px] text-[#BFEDE6]">
                        {item.value}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </div>
      </section>

      {/* On this page sub-navigation bar */}
      <nav
        aria-label="On this page"
        className="border-b border-[#E2E9EE] bg-white/95 backdrop-blur-[10px]"
      >
        <div className="mx-auto max-w-[1376px] px-4 sm:px-20">
          <ol className="flex items-center gap-1.5 overflow-x-auto py-2.5 sm:px-4">
            {ON_PAGE_ANCHORS.map((item) => (
              <li key={item.num} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition hover:bg-[#EAF5F4]"
                >
                  <span className="font-mono text-[12px] font-bold text-[#0A7C78]">
                    {item.num}
                  </span>
                  <span className="text-[14.5px] font-bold text-[#0B2236]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
