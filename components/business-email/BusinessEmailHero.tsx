import Link from "next/link";
import { ON_PAGE_ANCHORS } from "./data";

export default function BusinessEmailHero() {
  return (
    <>
      <section
        className="px-4 sm:px-8"
        style={{
          background:
            "radial-gradient(circle at 85% -10%, rgba(216, 240, 236, 1) 0%, rgba(216, 240, 236, 0) 60%), linear-gradient(180deg, rgba(247, 250, 251, 1) 0%, rgba(255, 255, 255, 1) 100%)",
        }}
      >
        <div className="mx-auto max-w-[1376px] px-2 pb-16 pt-6 sm:px-12 lg:pb-[84px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-[14px] py-2 font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#0A6662] shadow-[0_0_0_1px_#BFE3DE]">
                <span>@</span>
                <span>Business email</span>
              </span>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0B2236] sm:text-[54px] xl:text-[62px]">
                Make every email part of
                <br />
                <span className="text-[#0A7C78]">your brand.</span>
              </h1>

              <p className="mt-5 max-w-[580px] text-[17px] leading-[1.6] text-[#33475A] sm:text-[19px]">
                Use a domain you control with an email service you choose.
                Connect compatible services when you are ready.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#choose"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[26px] py-[13.5px] text-[17px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  <img
                    src="/business-email/icons/icon-btn-mail-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Explore Zoiko Mail</span>
                </a>

                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] border border-[#C9D5DE] bg-white px-6 py-[12.5px] text-[16px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                >
                  <img
                    src="/business-email/icons/icon-btn-search-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find a domain</span>
                </Link>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFF6E6] px-3.5 py-2">
                <img
                  src="/business-email/icons/icon-hero-amber-notice.svg"
                  alt=""
                  className="h-4 w-4 shrink-0"
                />
                <span className="text-[14px] font-bold text-[#5C3B00]">
                  Email is an optional service, with separate pricing and terms.
                </span>
              </div>
            </div>

            {/* Right Elevated Illustration Diagram */}
            <figure className="overflow-hidden rounded-[30px] bg-white shadow-[0_40px_80px_0_rgba(11,34,54,0.14),0_0_0_1px_#E2E9EE]">
              <div className="relative h-[260px]">
                <img
                  src="/business-email/hero-email-illustration.webp"
                  alt="Illustration: the address name@studio.example. Mail for your domain goes from the domain name, through DNS settings, to the email provider you choose."
                  className="h-full w-full object-cover"
                />

                {/* Overlapping Address Pill */}
                <div className="absolute inset-x-4 -bottom-7 flex items-center gap-3 rounded-[18px] bg-[#0B2236] px-4 py-3.5 shadow-[0_20px_40px_0_rgba(11,34,54,0.3)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2] text-[20px] font-extrabold text-[#0B2236]">
                    @
                  </span>
                  <div>
                    <p className="font-mono text-[15px] font-bold text-white">
                      name@studio.example
                    </p>
                    <p className="text-[13px] text-[#BFEDE6]">
                      Illustrative address
                    </p>
                  </div>
                </div>
              </div>

              {/* 3-Step Diagram Row */}
              <ol className="relative grid grid-cols-3 gap-2 px-[18px] pb-5 pt-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[18%] right-[18%] top-[68px] border-t-2 border-dashed border-[#0A7C78]"
                />
                <li className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#E6EEF4] ring-4 ring-white">
                    <img
                      src="/business-email/icons/icon-diagram-domain.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <span className="text-[12.5px] font-bold text-[#33475A]">
                    Domain name
                  </span>
                </li>
                <li className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#E6EEF4] ring-4 ring-white">
                    <img
                      src="/business-email/icons/icon-diagram-dns.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <span className="text-[12.5px] font-bold text-[#33475A]">
                    DNS settings
                  </span>
                </li>
                <li className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#E6EEF4] ring-4 ring-white">
                    <img
                      src="/business-email/icons/icon-diagram-provider.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <span className="text-[12.5px] font-bold text-[#33475A]">
                    Email provider
                  </span>
                </li>
              </ol>
            </figure>
          </div>
        </div>
      </section>

      {/* Sub-navigation bar */}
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
