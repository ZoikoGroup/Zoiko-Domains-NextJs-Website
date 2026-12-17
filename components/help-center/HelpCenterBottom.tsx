import Image from "next/image";
import Link from "next/link";
import { SAFETY_AND_SERVICE_LINKS } from "./data";

export default function HelpCenterBottom() {
  return (
    <>
      {/* 5. Manage Your Domains Split Banner */}
      <section className="bg-white px-4 pt-4 pb-16 sm:px-8 lg:px-[80px] lg:pt-[16px] lg:pb-[64px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 overflow-hidden rounded-[30px] bg-[#EAF5F4] lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center p-8 sm:p-10 lg:px-[48px] lg:py-[56.5px]">
            <span className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#0B2236]">
              <Image
                src="/help-center/icons/manage-domains-icon.svg"
                alt=""
                width={24}
                height={24}
                className="shrink-0"
              />
            </span>

            <h2 className="mt-[14px] font-display text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[38px] sm:leading-[41.8px]">
              Manage your domains
            </h2>

            <p className="mt-[13px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Review your domains, renewals and transfers in your account.
            </p>

            <div className="mt-[15px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] pt-[11.09px] pb-[11.91px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white"
              >
                My Domains
              </Link>
              <span className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#4A5B6B]">
                You’ll be asked to sign in first.
              </span>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-[#04182A] lg:h-[320px]">
            <Image
              src="/help-center/manage-bird.webp"
              alt="A small yellow bird perched on a slender branch"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Support and Safety Photo Cards */}
      <section className="bg-white px-4 pb-16 sm:px-8 lg:px-[80px] lg:pb-[80px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-[20px] lg:grid-cols-2">
          {/* Left Card: Still need help? */}
          <article className="relative isolate flex min-h-[380px] flex-col items-start justify-end gap-[12px] overflow-hidden rounded-[28px] bg-[#04182A] p-7 sm:p-[32px] lg:h-[444.86px]">
            <Image
              src="/help-center/bottom-cat.webp"
              alt="A tabby cat looking up attentively"
              fill
              sizes="(min-width: 1024px) 630px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.92)_62%)]"
            />

            <h2 className="font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] !text-white sm:text-[38px] sm:leading-[41.8px]">
              Still need help?
            </h2>

            <p className="font-sans text-[17px] leading-[26.35px] font-normal text-[#DCE6EE]">
              Contact Support for questions you could not resolve here.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[20px] pt-[11.1px] pb-[11.9px] font-sans text-[16px] leading-[24.8px] font-extrabold text-[#0B2236]"
            >
              Contact Support
            </Link>
          </article>

          {/* Right Card: Safety & service */}
          <article className="relative isolate flex min-h-[380px] flex-col justify-end gap-[12px] overflow-hidden rounded-[28px] bg-[#04182A] p-7 sm:p-[32px] lg:h-[444.86px]">
            <Image
              src="/help-center/bottom-bird.webp"
              alt="A watchful bird with a dark crest"
              fill
              sizes="(min-width: 1024px) 630px, 100vw"
              className="-z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.92)_62%)]"
            />

            <h2 className="font-display text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em] !text-white sm:text-[34px] sm:leading-[37.4px]">
              Safety &amp; service
            </h2>

            <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#DCE6EE]">
              Reports go to dedicated processes, separate from sales.
            </p>

            <ul className="flex flex-col gap-[8px]">
              {SAFETY_AND_SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between gap-[12px] rounded-[14px] border border-white/20 bg-white/10 px-[17px] py-[13.6px] backdrop-blur-[8px]"
                  >
                    <div className="flex items-center gap-[12px]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="shrink-0"
                      />
                      <span className="font-sans text-[16px] leading-[24.8px] font-bold text-white">
                        {item.label}
                      </span>
                    </div>

                    <Image
                      src="/help-center/icons/safety-arrow.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
