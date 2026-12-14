import Image from "next/image";
import Link from "next/link";
import { ICON, IMG, JOURNEY_LINKS, JOURNEY_STEPS } from "./data";

export default function DomainJourney() {
  return (
    <section
      aria-labelledby="domain-journey-title"
      className="relative isolate overflow-hidden bg-[#15457F] px-4 py-14 sm:px-8 lg:px-[80px] lg:py-[52px]"
    >
      <Image
        src={IMG.journeyBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="pointer-events-none -z-10 object-cover"
      />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px]">
        <div className="grid overflow-hidden rounded-[24px] bg-[#0B2236] shadow-[0_30px_60px_rgba(0,0,0,0.3)] lg:grid-cols-2">
          <div className="flex flex-col px-[24px] py-[36px] sm:px-[48px] sm:py-[48px]">
            <p className="font-mono text-[11.5px] font-semibold tracking-[0.2em] text-[#AFC1D3] uppercase">
              Already have a domain?
            </p>
            <h2
              id="domain-journey-title"
              className="mt-[12px] font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.03em] !text-white sm:text-[36px]"
            >
              Your domain journey doesn’t change
            </h2>
            <p className="mt-[10px] font-sans text-[15px] text-[#C3D0DD]">
              None of these tasks need another Zoiko product.
            </p>

            <ul className="mt-[24px] flex flex-col gap-[10px]">
              {JOURNEY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`flex h-[52px] items-center justify-between rounded-[10px] px-[18px] font-sans text-[15px] font-bold transition-colors ${
                      link.highlight
                        ? "bg-[#40D4B2] text-[#0B2236] hover:bg-[#34C4A3]"
                        : "border border-white/15 text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                    <Image
                      src={link.highlight ? ICON.searchDark : ICON.arrowRightMint}
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[280px]">
            <Image
              src={IMG.journeyPhoto}
              alt="A busy open-plan office with people working at laptops"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {JOURNEY_STEPS.map((step, i) => (
            <li
              key={step}
              className="rounded-[14px] border-l-[3px] border-[#40D4B2] bg-white px-[24px] py-[24px] shadow-[0_10px_24px_rgba(0,0,0,0.15)]"
            >
              <p className="font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#12806E] uppercase">
                Step 0{i + 1}
              </p>
              <p className="mt-[8px] font-sans text-[15.5px] leading-[1.5] font-bold text-[#0B2236]">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
