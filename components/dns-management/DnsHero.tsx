"use client";

import Link from "next/link";
import { HERO_TRUST_ITEMS } from "./data";

export default function DnsHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        {/* Background Photo + Gradient Overlays */}
        <img
          src="/dns-management/bg-hero-network.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(113deg, rgba(4, 24, 42, 0.96) 0%, rgba(4, 24, 42, 0.82) 48%, rgba(4, 24, 42, 0.45) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[240px] top-[240px] h-[760px] w-[760px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(63, 211, 194, 0.36) 0%, rgba(63, 211, 194, 0) 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 pb-20 pt-8 sm:px-12 sm:pb-24 sm:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_#3FD3C2]" />
                <span className="font-mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#3FD3C2]">
                  DNS Management
                </span>
              </span>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.03] tracking-[-0.04em] text-white sm:text-[56px] xl:text-[62px]">
                Manage your domain’s
                <br />
                DNS{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] via-[#BFEDE6] to-[#F2B544] bg-clip-text text-transparent">
                  with confidence.
                </span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#E1E9EF] sm:text-[19px]">
                Connect your domain to your website, email and compatible
                services. Review your DNS settings and understand what a change
                will affect before you make it.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-7 py-3.5 text-[17px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Manage DNS
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 py-2.5 text-[16px] font-bold text-white underline hover:text-[#BFEDE6]"
                >
                  <span>Find your domain</span>
                  <img
                    src="/dns-management/icons/icon-arrow-right-white.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>

              <p className="mt-5 text-[14.5px] leading-[1.55] text-[#C3D2DE]">
                Sign-in required to see or change DNS. Your records are never
                shown on public pages.
              </p>
            </div>

            {/* Right Glass Diagram Card */}
            <aside className="rounded-[28px] border border-white/20 bg-[#082036]/60 p-6 shadow-[0_40px_90px_0_rgba(0,0,0,0.42)] backdrop-blur-[18px] sm:p-[27px]">
              <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#BFEDE6]">
                How one domain connects
              </p>

              <div className="mt-3 flex items-center gap-3 rounded-[16px] bg-white px-4 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0B2236]">
                  <img
                    src="/dns-management/icons/icon-domain-globe.svg"
                    alt=""
                    className="h-[22px] w-[22px]"
                  />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold text-[#4A5B6B]">
                    Your domain
                  </p>
                  <p className="font-mono text-[18px] font-bold text-[#0B2236]">
                    studio.example
                  </p>
                </div>
              </div>

              {/* Teal Connector Bracket */}
              <div aria-hidden="true" className="mx-auto mt-1 flex flex-col items-center px-[16%]">
                <span className="h-2.5 w-[2px] bg-[#3FD3C2]" />
                <div className="h-4 w-full rounded-t-[12px] border-x-2 border-t-2 border-[#3FD3C2]" />
              </div>

              {/* Connected Services Strip */}
              <ul
                aria-label="Services this domain connects to"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
              >
                <li className="rounded-[14px] border border-white/18 bg-white/8 p-3.5 pb-6">
                  <div className="flex items-center gap-2">
                    <img
                      src="/dns-management/icons/icon-service-website.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[16px] font-extrabold text-white">
                      Website
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[12px] text-[#BFEDE6]">
                    A · 192.0.2.10
                  </p>
                </li>

                <li className="rounded-[14px] border border-white/18 bg-white/8 p-3.5 pb-6">
                  <div className="flex items-center gap-2">
                    <img
                      src="/dns-management/icons/icon-service-email.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[16px] font-extrabold text-white">
                      Email
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[12px] text-[#BFEDE6]">
                    MX · mail.example
                  </p>
                </li>

                <li className="rounded-[14px] border border-white/18 bg-white/8 p-3.5 pb-6">
                  <div className="flex items-center gap-2">
                    <img
                      src="/dns-management/icons/icon-service-verify.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[16px] font-extrabold text-white">
                      Verification
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[12px] text-[#BFEDE6]">
                    TXT · _verify
                  </p>
                </li>
              </ul>

              <p className="mt-4 text-[13px] text-[#A9BBCA]">
                Illustration with reserved example names and documentation
                addresses.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom Trust Strip */}
      <div className="border-t border-white/8 bg-[#062038] px-4 py-4 sm:px-8">
        <ul className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-2 sm:px-12">
          {HERO_TRUST_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <img
                src="/dns-management/icons/icon-check-teal.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
              <span className="text-[14.5px] font-semibold text-[#DCE6EE]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
