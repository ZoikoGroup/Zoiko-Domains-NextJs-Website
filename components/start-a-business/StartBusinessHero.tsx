import Link from "next/link";
import { HERO_TRUST_ITEMS, ON_PAGE_ANCHORS } from "./data";

export default function StartBusinessHero() {
  return (
    <>
      <section
        className="relative overflow-hidden px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(171deg, rgba(234, 245, 244, 1) 0%, rgba(247, 250, 251, 1) 58%, rgba(255, 255, 255, 1) 100%)",
        }}
      >
        {/* Top-right radial turquoise highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-64 right-0 h-[620px] w-[620px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(63, 211, 194, 0.22) 0%, rgba(63, 211, 194, 0) 65%)",
          }}
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-16 pt-8 sm:px-12 lg:pb-[72px]">
          <div className="grid items-center gap-11 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
            {/* Left Copy & Trust Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-2 font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#0A6662] shadow-[0_0_0_1px_#BFE3DE]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#E07A5F]"
                />
                <span>Start a business</span>
              </span>

              <h1 className="mt-5 font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0B2236] sm:text-[52px] xl:text-[60px]">
                Find the domain name
                <br />
                for <span className="text-[#0A7C78]">your business.</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-[#33475A] sm:text-[19px]">
                Choose a name, understand the costs and connect it to the
                services you need, when you are ready.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  <img
                    src="/start-a-business/icons/icon-search-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Search domains</span>
                </Link>

                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-6 py-[12.5px] text-[16px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                >
                  View domain pricing
                </Link>
              </div>

              <ul className="mt-6 flex flex-wrap items-center gap-x-[22px] gap-y-2.5">
                {HERO_TRUST_ITEMS.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[14px] font-semibold text-[#33475A]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Bento Photos & Dark Stack Diagram */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] sm:grid-rows-[250px_210px]">
              <figure className="h-[260px] overflow-hidden rounded-[26px] sm:row-span-2 sm:h-full">
                <img
                  src="/start-a-business/hero-shop-owner.webp"
                  alt="A shop owner among warm hanging lights"
                  className="h-full w-full object-cover"
                />
              </figure>

              <figure className="h-[200px] overflow-hidden rounded-[26px] sm:h-full">
                <img
                  src="/start-a-business/hero-wooden-blocks.webp"
                  alt="Simple wooden building blocks on a table"
                  className="h-full w-full object-cover"
                />
              </figure>

              {/* Illustrative Stack Card */}
              <div
                aria-label="Illustration: a domain, studio.example, which can later connect to an optional website and optional email. Separate choices."
                className="flex flex-col justify-center gap-2 rounded-[26px] bg-[#0B2236] p-[18px]"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2B544]">
                  Illustrative
                </span>

                <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#3FD3C2]/50 bg-[#3FD3C2]/15 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/start-a-business/icons/icon-card-domain.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="font-mono text-[13px] font-bold text-white">
                      studio.example
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#BFEDE6]">
                    Your domain
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[12px] border border-white/15 bg-white/[0.06] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/start-a-business/icons/icon-card-website.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[13px] font-bold text-white">
                      Website
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#BFEDE6]">
                    Optional
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[12px] border border-white/15 bg-white/[0.06] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/start-a-business/icons/icon-card-email.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[13px] font-bold text-white">
                      Email
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#BFEDE6]">
                    Optional
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-navigation */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-20 border-b border-[#E2E9EE] bg-white/95 backdrop-blur-md"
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
