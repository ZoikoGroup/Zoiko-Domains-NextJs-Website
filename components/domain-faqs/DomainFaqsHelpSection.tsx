import Image from "next/image";
import Link from "next/link";

export default function DomainFaqsHelpSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:pt-[72px] lg:pb-[88px]">
      <div className="mx-auto grid w-full max-w-[1280px] gap-[20px] lg:grid-cols-2">
        {/* Card 1: Learn more about domains */}
        <article className="grid overflow-hidden rounded-[26px] bg-white shadow-[0_0_0_1px_#E2E9EE] sm:min-h-[304px] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative min-h-[220px] sm:min-h-full">
            <Image
              src="/domain-faqs/guidance-bird-leaves.webp"
              alt="A small bird perched among fresh spring leaves"
              fill
              sizes="(min-width: 1024px) 252px, (min-width: 640px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 p-[28px]">
            <div className="flex flex-col gap-[13px]">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[13px] bg-[#0B2236]">
                <Image
                  src="/domain-faqs/icons/icon-learn-book.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden
                />
              </div>

              <h2 className="font-display text-[26px] leading-[29.9px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Learn more about
                <br />
                domains.
              </h2>
            </div>

            <div className="flex flex-col gap-[8px]">
              <Link
                href="/domain-guides"
                className="flex items-center justify-between gap-3 rounded-[14px] bg-[#F4F8F9] px-[16px] py-[8px] transition-colors duration-150 hover:bg-[#E8F1F4]"
              >
                <div className="flex flex-col">
                  <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    Domain Guides
                  </span>
                  <span className="font-sans text-[14px] leading-[21.7px] font-medium text-[#4A5B6B]">
                    Practical guidance, step by step
                  </span>
                </div>
                <Image
                  src="/domain-faqs/icons/icon-arrow-right.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                  className="shrink-0"
                />
              </Link>

              <Link
                href="/transfer-faqs"
                className="flex items-center justify-between gap-3 rounded-[14px] bg-[#F4F8F9] px-[16px] py-[8px] transition-colors duration-150 hover:bg-[#E8F1F4]"
              >
                <div className="flex flex-col">
                  <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    Transfer FAQs
                  </span>
                  <span className="font-sans text-[14px] leading-[21.7px] font-medium text-[#4A5B6B]">
                    Detailed transfer questions
                  </span>
                </div>
                <Image
                  src="/domain-faqs/icons/icon-arrow-right.svg"
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>
        </article>

        {/* Card 2: Still need help? */}
        <article className="grid overflow-hidden rounded-[26px] bg-white shadow-[0_0_0_1px_#E2E9EE] sm:min-h-[304px] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative min-h-[220px] sm:min-h-full">
            <Image
              src="/domain-faqs/help-dog-field.webp"
              alt="A small dog trotting happily across a field"
              fill
              sizes="(min-width: 1024px) 252px, (min-width: 640px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 p-[28px]">
            <div className="flex flex-col">
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[13px] bg-[#0B2236]">
                <Image
                  src="/domain-faqs/icons/icon-help-support.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden
                />
              </div>

              <h2 className="mt-[14px] font-display text-[26px] leading-[29.9px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Still need help?
              </h2>

              <p className="mt-[14px] font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                Find support for your domain.
              </p>

              <div className="mt-[14px] flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/help-center"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
                >
                  Help Center
                </Link>
                <Link
                  href="/contact-support"
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F4F8F9]"
                >
                  Contact Support
                </Link>
              </div>
            </div>

            <p className="font-sans text-[14.5px] leading-[22.48px] text-[#4A5B6B]">
              Suspect abuse or an unauthorized change?
              <br />
              <Link
                href="/report-abuse"
                className="font-bold text-[#0A6662] underline underline-offset-2 hover:text-[#08514e]"
              >
                Report abuse
              </Link>{" "}
              ·{" "}
              <Link
                href="/report-a-security-issue"
                className="font-bold text-[#0A6662] underline underline-offset-2 hover:text-[#08514e]"
              >
                Report a security issue
              </Link>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
