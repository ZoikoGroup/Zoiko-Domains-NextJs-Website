import Image from "next/image";
import Link from "next/link";
import { LEGAL_POLICY_LINKS, SELF_SERVICE_LINKS } from "./data";

export default function OtherInquiriesSection() {
  return (
    <section id="other-inquiries" className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[24px] px-2 pt-16 pb-16 sm:px-6 lg:px-[48px] lg:pt-[71px] lg:pb-[88px]">
        <div className="flex flex-col gap-[10px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            More ways to get help
          </p>
          <h2 className="font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
            Other inquiries
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-[18px] lg:grid-cols-3">
          {/* Card 1: Self-service help */}
          <article className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <div className="relative h-[150px] w-full shrink-0 bg-[#04182A]">
              <Image
                src="/contact-support/inquiries-self-service.webp"
                alt="A tabby cat looking up attentively"
                fill
                sizes="(min-width: 1024px) 415px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[10px] p-[20px]">
              <h3 className="font-display text-[20px] leading-[31px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Self-service help
              </h3>

              <ul className="flex flex-col">
                {SELF_SERVICE_LINKS.map((item) => (
                  <li key={item.label} className="border-b border-[#EEF2F5]">
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between pt-[10.59px] pb-[11.61px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors hover:text-[#0A7C78]"
                    >
                      <span>{item.label}</span>
                      <Image
                        src="/contact-support/icons/list-arrow.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 2: Legal & policy requests */}
          <article className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <div className="relative h-[150px] w-full shrink-0 bg-[#04182A]">
              <Image
                src="/contact-support/inquiries-legal.webp"
                alt="An owl watching quietly from a dark forest"
                fill
                sizes="(min-width: 1024px) 415px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[10px] p-[20px]">
              <h3 className="font-display text-[20px] leading-[31px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Legal &amp; policy requests
              </h3>

              <ul className="flex flex-col">
                {LEGAL_POLICY_LINKS.map((item) => (
                  <li key={item.label} className="border-b border-[#EEF2F5]">
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between pt-[10.59px] pb-[11.61px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors hover:text-[#0A7C78]"
                    >
                      <span>{item.label}</span>
                      <Image
                        src="/contact-support/icons/list-arrow.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 3: Company, media or partnership */}
          <article className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <div className="relative h-[150px] w-full shrink-0 bg-[#04182A]">
              <Image
                src="/contact-support/inquiries-company.webp"
                alt="A small bird perched among fresh spring leaves"
                fill
                sizes="(min-width: 1024px) 415px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[10px] px-[20px] pt-[20px] pb-[34.92px]">
              <h3 className="font-display text-[20px] leading-[31px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Company, media or partnership
              </h3>

              <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#33475A]">
                Company, media and partnership inquiries will be
                <br className="hidden xl:inline" /> listed here where
                available. Learn more{" "}
                <Link
                  href="/about-us"
                  className="font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                >
                  about
                  <br className="hidden xl:inline" /> Zoiko Domains
                </Link>
                .
              </p>

              <p className="font-sans text-[14px] leading-[21.7px] font-normal text-[#4A5B6B]">
                We don’t offer walk-in support at our offices.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
