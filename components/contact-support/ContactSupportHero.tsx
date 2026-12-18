import Image from "next/image";
import Link from "next/link";
import { URGENT_LINKS } from "./data";

export default function ContactSupportHero() {
  return (
    <section className="relative isolate overflow-x-clip bg-[linear-gradient(164deg,rgba(6,38,58,1)_0%,rgba(11,34,54,1)_61%,rgba(10,79,76,1)_100%)] px-4 sm:px-8">
      {/* Top-right turquoise ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_0%,rgba(63,211,194,0.22)_0%,rgba(63,211,194,0)_60%)]"
      />

      <div className="mx-auto flex w-full max-w-[1376px] flex-col px-2 pt-[22px] pb-14 sm:px-6 lg:px-[48px] lg:pb-[64px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[262.17px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[40px]">
          {/* Left Hero Copy + Actions */}
          <div className="flex flex-col items-start">
            <p className="font-mono text-[13.5px] leading-[20.93px] font-bold tracking-[0.18em] text-[#3FD3C2] uppercase">
              CONTACT SUPPORT
            </p>

            <h1 className="mt-[15px] font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] !text-white sm:text-[48px] sm:leading-[50.4px]">
              Contact Support
            </h1>

            <p className="mt-[17px] font-sans text-[20px] leading-[31px] font-bold text-white sm:text-[22px] sm:leading-[34.1px]">
              Get help with your domain.
            </p>

            <p className="mt-[15px] max-w-[560px] pb-[0.8px] font-sans text-[17px] leading-[27px] font-normal text-[#D9E2E8] sm:text-[18px] sm:leading-[28.8px]">
              Choose the type of inquiry that best describes what you need.
            </p>

            <div className="mt-[17px] flex flex-wrap items-center gap-x-[20px] gap-y-[12px]">
              <Link
                href="#support-request"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] pt-[13.09px] pb-[13.91px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236] transition-colors hover:bg-[#5ae0d0]"
              >
                Start a request
              </Link>

              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center gap-[8px] pt-[11.09px] pb-[11.91px] font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2] underline underline-offset-4 transition-colors hover:text-[#6ae3d5]"
              >
                <span>Visit Help Center</span>
                <Image
                  src="/contact-support/icons/hero-arrow-right.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>

          {/* Right Frosted Dark Urgent Card */}
          <div
            role="region"
            aria-label="Urgent or sensitive inquiries"
            className="flex flex-col items-stretch gap-[10px] rounded-[24px] border border-white/20 bg-white/8 px-[21px] pt-[20px] pb-[21px] backdrop-blur-[12px]"
          >
            <h2 className="font-mono text-[15px] leading-[23.25px] font-bold tracking-[0.12em] !text-[#3FD3C2] uppercase">
              Urgent or sensitive?
            </h2>

            <ul className="flex flex-col gap-[8px]">
              {URGENT_LINKS.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-[12px] rounded-[16px] bg-white/8 py-[14.14px] pr-[15px] pl-[9px] transition-colors hover:bg-white/14"
                  >
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#3FD3C2]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="shrink-0"
                      />
                    </span>

                    <div className="flex flex-1 flex-col">
                      <span className="font-sans text-[16px] leading-[24.8px] font-bold text-white">
                        {item.title}
                      </span>
                      <span className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#C9D6DF]">
                        {item.subtitle}
                      </span>
                    </div>

                    <Image
                      src={item.arrow}
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="font-sans text-[13.5px] leading-[20.93px] font-normal text-[#C9D6DF]">
              Disputes and registration data requests use dedicated{" "}
              <Link
                href="#other-inquiries"
                className="font-bold text-[#3FD3C2] underline underline-offset-2 transition-colors hover:text-[#6ae3d5]"
              >
                legal routes
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
