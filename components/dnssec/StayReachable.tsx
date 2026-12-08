import Image from "next/image";
import Link from "next/link";
import { STAY_REACHABLE_ITEMS } from "./data";

export default function StayReachable() {
  return (
    <section
      id="stay-reachable"
      className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:pt-[88px] lg:pb-[72px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 overflow-hidden rounded-[32px] shadow-[0_0_0_1px_#E2E9EE] lg:grid-cols-2">
        <figure className="relative min-h-[300px] lg:min-h-[501.22px]">
          <Image
            src="/dnssec/hero-canyon.webp"
            alt="A small boat on calm water at sunset"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-col justify-center gap-[18px] bg-[#F7FAFB] p-6 sm:p-[44px]">
          <div className="flex flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Stay reachable
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Keep your website and
              <br className="hidden sm:inline" /> email reachable.
            </h2>
            <p className="mt-[12px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Changing nameservers or removing DNSSEC requires coordination.
              <br className="hidden min-[1400px]:inline" /> Incorrect configuration can prevent DNS
              resolution.
            </p>
          </div>

          <ul className="flex flex-col gap-[12px]">
            {STAY_REACHABLE_ITEMS.map((item) => (
              <li key={item.text} className="flex items-start gap-[10px]">
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="mt-[2px] shrink-0"
                />
                <span className="font-sans text-[16px] leading-[24.8px] font-normal text-[#0B2236]">
                  {item.text.split("\n").map((line, i, arr) => (
                    <span key={line}>
                      {line}
                      {i < arr.length - 1 && (
                        <>
                          <br className="hidden min-[1400px]:inline" />{" "}
                        </>
                      )}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-[6px]">
            <Link
              href="/nameservers"
              className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
            >
              <span>Nameserver guidance</span>
              <Image
                src="/dnssec/icons/icon-arrow-green.svg"
                alt=""
                width={18}
                height={18}
              />
            </Link>

            <Link
              href="/help-center"
              className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
            >
              <span>Help Center</span>
              <Image
                src="/dnssec/icons/icon-arrow-green.svg"
                alt=""
                width={18}
                height={18}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
