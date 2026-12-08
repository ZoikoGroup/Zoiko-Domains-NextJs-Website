import Image from "next/image";
import { THREE_STEPS } from "./data";

export default function ThreeSteps() {
  return (
    <section id="three-steps" className="relative isolate overflow-hidden bg-[#04182A] px-4 sm:px-8">
      <Image
        src="/dnssec/steps-bg-659222.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.9)_0%,rgba(4,24,42,0.55)_60%,rgba(4,24,42,0.85)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[96px]">
        <div className="max-w-[760px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#3FD3C2] uppercase">
            Three steps
          </p>
          <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
            Check. Review. Verify.
          </h2>
          <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#D9E2E8]">
            The same path for every domain, whoever hosts its DNS.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {THREE_STEPS.map((step) => (
            <li
              key={step.num}
              className="flex flex-col rounded-[24px] border border-white/20 bg-[rgba(8,32,54,0.6)] p-[25px] backdrop-blur-[14px]"
            >
              <span className="w-fit bg-[linear-gradient(180deg,#3FD3C2_0%,rgba(63,211,194,0.25)_100%)] bg-clip-text font-display text-[56px] leading-[56px] font-extrabold text-transparent">
                {step.num}
              </span>
              <h3 className="mt-[10px] font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] !text-white">
                {step.title}
              </h3>
              <p className="mt-[9px] font-sans text-[16px] leading-[25.6px] font-normal text-[#DCE6EE]">
                {step.description.split("\n").map((line, i, arr) => (
                  <span key={line}>
                    {line}
                    {i < arr.length - 1 && (
                      <>
                        <br className="hidden min-[1400px]:inline" />{" "}
                      </>
                    )}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex max-w-[760px] items-start gap-[10px]">
          <Image
            src="/dnssec/icons/icon-steps-info.svg"
            alt=""
            width={20}
            height={20}
            className="mt-[2px] shrink-0"
          />
          <p className="font-sans text-[16px] leading-[24.8px] font-normal text-[#DCE6EE]">
            Changes aren’t instant. Resolvers keep cached answers until they expire, so protection
            is
            <br className="hidden lg:inline" /> confirmed only when the parent DS record and
            validation both check out.
          </p>
        </div>
      </div>
    </section>
  );
}
