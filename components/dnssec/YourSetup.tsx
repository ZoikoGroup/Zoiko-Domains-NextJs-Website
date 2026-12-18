import Image from "next/image";
import Link from "next/link";

export default function YourSetup() {
  return (
    <section id="your-setup" className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-[18px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Your setup
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Choose the right setup for your
              <br className="hidden sm:inline" /> domain.
            </h2>
            <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Your options depend on your extension, registrar and DNS provider.
            </p>
          </div>

          <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B] lg:pr-[30px]">
            Eligibility is checked per domain after you sign in.
            <br className="hidden sm:inline" /> Nothing on this page changes your settings.
          </p>
        </div>

        {/* 3 Setup Cards */}
        <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {/* Card 1: Managed DNS */}
          <article className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]">
            <figure className="relative h-[210px] w-full shrink-0 overflow-hidden">
              <Image
                src="/dnssec/setup-managed.webp"
                alt="An alpine hut on a green meadow"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute top-[14px] left-[14px] rounded-full bg-[#E3F4EF] px-[11px] py-[4.6px] font-sans text-[13px] leading-[20.15px] font-extrabold text-[#0A6662]">
                Managed DNS
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col p-[22px]">
              <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Your DNS is hosted with us
              </h3>
              <p className="mt-[9px] font-sans text-[16px] leading-[25.6px] font-normal text-[#33475A]">
                When we host your DNS and your extension
                <br className="hidden min-[1400px]:inline" /> supports it, we can sign your zone and
                publish
                <br className="hidden min-[1400px]:inline" /> the matching DS record for you.
              </p>

              <div className="mt-auto pt-[28px] lg:pt-[75px]">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                >
                  <span>Review setup</span>
                  <Image
                    src="/dnssec/icons/icon-arrow-green.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>
            </div>
          </article>

          {/* Card 2: External DNS */}
          <article className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]">
            <figure className="relative h-[210px] w-full shrink-0 overflow-hidden">
              <Image
                src="/dnssec/setup-external.webp"
                alt="Boats moored on a creek in front of old city buildings"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute top-[14px] left-[14px] rounded-full bg-[#FFF1DC] px-[11px] py-[4.6px] font-sans text-[13px] leading-[20.15px] font-extrabold text-[#7A4A00]">
                External DNS
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col p-[22px]">
              <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Another provider hosts your DNS
              </h3>
              <p className="mt-[9px] font-sans text-[16px] leading-[25.6px] font-normal text-[#33475A]">
                Your DNS provider signs the zone. Add the DS
                <br className="hidden min-[1400px]:inline" /> record details they give you at your
                registrar —
                <br className="hidden min-[1400px]:inline" /> never a private key.
              </p>

              <div className="mt-auto pt-[28px] lg:pt-[75px]">
                <Link
                  href="/dns/nameservers"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                >
                  <span>Review provider requirements</span>
                  <Image
                    src="/dnssec/icons/icon-arrow-green.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>
            </div>
          </article>

          {/* Card 3: Unknown or unsupported */}
          <article className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]">
            <figure className="relative h-[210px] w-full shrink-0 overflow-hidden">
              <Image
                src="/dnssec/setup-unsupported.webp"
                alt="Grey clouds over a pale sky"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute top-[14px] left-[14px] rounded-full bg-[#EEF2F5] px-[11px] py-[4.6px] font-sans text-[13px] leading-[20.15px] font-extrabold text-[#33475A]">
                Unknown or unsupported
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col p-[22px]">
              <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                Not sure, or not supported
              </h3>
              <p className="mt-[9px] font-sans text-[16px] leading-[25.6px] font-normal text-[#33475A]">
                We can’t confirm DNSSEC support for this
                <br className="hidden min-[1400px]:inline" /> configuration. Check with your DNS
                provider or
                <br className="hidden min-[1400px]:inline" /> contact support.
              </p>

              <div className="mt-[14px] rounded-[12px] bg-[#F2F6F8] px-[12px] py-[10px]">
                <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#33475A]">
                  Some extensions don’t support it: “DNSSEC is not
                  <br className="hidden min-[1400px]:inline" /> available for this configuration.”
                </p>
              </div>

              <div className="mt-auto pt-[14px]">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                >
                  <span>Contact support</span>
                  <Image
                    src="/dnssec/icons/icon-arrow-green.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
