import Image from "next/image";
import Link from "next/link";
import { RELATED_POLICIES } from "./data";

export default function CookieRelatedAndHelp() {
  return (
    <>
      {/* Section - T07 Related policies */}
      <section
        id="related-policies"
        className="scroll-mt-24 border-t border-[#E5EAE0] bg-[#F5F7F4] px-4 py-16 sm:px-8 lg:px-[80px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-2 px-2 sm:px-6 lg:px-[40px]">
          <div className="inline-flex items-center gap-[10px]">
            <span className="h-[3px] w-[22px] rounded-[2px] bg-[#C9E312]" aria-hidden />
            <span className="font-mono text-[12.5px] font-bold tracking-[0.16em] text-[#1748A8] uppercase">
              Read alongside this page
            </span>
          </div>

          <h2 className="font-display text-[30px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
            Related policies
          </h2>

          <ul className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {RELATED_POLICIES.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex h-full items-center gap-3.5 rounded-[18px] border border-[#E5EAE0] bg-white p-4 transition hover:border-[#1D5FD6] hover:shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#EAF1FC] transition group-hover:bg-[#D8F21C]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[15.5px] leading-[1.3] font-bold text-[#0B2236]">
                      {item.title}
                    </p>
                    <p className="pt-1 font-sans text-[13.5px] leading-[1.45] text-[#475668]">
                      {item.description}
                    </p>
                  </div>

                  <Image
                    src="/cookie-preferences/icons/icon-notice-link.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden
                    className="shrink-0 opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section - T08 Help */}
      <section className="bg-[#F5F7F4] px-4 pb-16 sm:px-8 lg:px-[120px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] bg-[linear-gradient(162deg,#0B2236_0%,#123A66_100%)] px-6 py-7 sm:px-7 lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[60px] right-0 -z-10 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,242,28,0.35)_0%,rgba(216,242,28,0)_70%)]"
            />

            <div className="flex items-start gap-4 sm:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#D8F21C]">
                <Image
                  src="/cookie-preferences/icons/icon-help-cookie.svg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden
                />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[22px] leading-[1.25] font-extrabold !text-white">
                  Questions about cookies or privacy?
                </h2>
                <p className="font-sans text-[15px] leading-[1.55] text-[#CBD6E2]">
                  Our privacy team can explain the technologies we use and help
                  with requests about your data.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-[12px] bg-[#D8F21C] px-5 font-sans text-[15px] font-bold text-[#141A16] transition hover:brightness-95"
              >
                <span>Contact support</span>
                <Image
                  src="/cookie-preferences/icons/icon-contact-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                />
              </Link>
              <Link
                href="/help"
                className="inline-flex h-[46px] items-center justify-center rounded-[12px] border-[1.5px] border-white/60 bg-white/[0.02] px-5 font-sans text-[15px] font-bold text-white transition hover:bg-white/[0.1]"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
