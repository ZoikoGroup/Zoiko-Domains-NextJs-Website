import Image from "next/image";
import Link from "next/link";
import ManageSecurityButton from "./ManageSecurityButton";
import { HONEST_STATUS_ITEMS, LOCK_CHANGE_STEPS, WHAT_TO_DO_NOW } from "./data";

export default function LockChangesAndHelp() {
  return (
    <>
      {/* Section 03: Lock changes */}
      <section
        id="lock-changes"
        className="bg-white px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[88px]"
      >
        <div className="mx-auto grid w-full max-w-[1280px] items-start gap-[40px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left column: 5-step vertical timeline */}
          <div className="flex flex-col gap-[26px]">
            <div className="flex flex-col">
              <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
                Lock changes
              </p>
              <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                How a transfer lock change works.
              </h2>
              <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
                Enable and disable are reviewed actions, never instant switches.
              </p>
            </div>

            <ol className="flex flex-col">
              {LOCK_CHANGE_STEPS.map((step, index) => (
                <li
                  key={step.num}
                  className="relative flex flex-col gap-[5px] pb-[26px] pl-[64px]"
                >
                  {index < LOCK_CHANGE_STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-[44px] bottom-0 left-[21px] w-[2px] bg-[#BFE3DE]"
                    />
                  )}
                  <span className="absolute top-0 left-0 flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#0B2236] font-mono text-[16px] leading-[24.8px] font-bold text-[#3FD3C2]">
                    {step.num}
                  </span>
                  <h3 className="font-display text-[20px] leading-[31px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                    {step.title}
                  </h3>
                  <p className="font-sans text-[16px] leading-[25.6px] font-normal text-[#33475A]">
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

            <div>
              <ManageSecurityButton variant="surfie" />
            </div>
          </div>

          {/* Right column: Honest status photo card */}
          <div className="relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-[24px] lg:min-h-[588px]">
            <Image
              src="/domain-security/honest-status-tower-685dc6.webp"
              alt="A glass office tower seen from below"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="pointer-events-none -z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_30%,rgba(4,24,42,0.92)_100%)]"
            />

            <p className="font-mono text-[12.5px] leading-[19.38px] font-normal tracking-[0.12em] text-[#3FD3C2] uppercase">
              HONEST STATUS
            </p>
            <h3 className="mt-[10px] font-display text-[22px] leading-[27.5px] font-extrabold tracking-[-0.02em] !text-white">
              We only say “done” when the registrar
              <br className="hidden min-[1400px]:inline" /> confirms it.
            </h3>

            <ul className="mt-[16px] grid grid-cols-1 gap-[8px] sm:grid-cols-2">
              {HONEST_STATUS_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col rounded-[14px] border border-white/20 bg-[rgba(8,32,54,0.66)] px-[13px] py-[11px] backdrop-blur-[12px]"
                >
                  <strong className="font-sans text-[13.5px] leading-[18.9px] font-bold text-[#3FD3C2]">
                    {item.title}
                  </strong>
                  <span className="font-sans text-[13.5px] leading-[18.9px] font-normal whitespace-pre-line text-white">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 04: Get help (Unauthorized changes) */}
      <section
        id="get-help"
        className="bg-[#F2F6F8] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[88px]"
      >
        <div className="mx-auto grid w-full max-w-[1280px] items-stretch gap-[20px] lg:grid-cols-[minmax(0,598fr)_minmax(0,662fr)]">
          {/* Left card: Illuminated exit sign */}
          <div className="relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#04182A] p-6 sm:p-[34px] lg:min-h-[528.61px]">
            <Image
              src="/domain-security/unauthorized-exit-78e408.webp"
              alt="An illuminated exit sign in a dark corridor"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="pointer-events-none -z-20 object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0)_20%,rgba(4,24,42,0.9)_75%)]"
            />

            <p className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.14em] text-[#F2B544] uppercase">
              UNAUTHORIZED CHANGES
            </p>
            <h2 className="mt-[15px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] !text-white sm:text-[42px]">
              Something doesn’t look
              <br className="hidden sm:inline" /> right?
            </h2>
            <p className="mt-[12px] max-w-[488px] font-sans text-[17px] leading-[27.2px] font-normal text-[#DCE6EE]">
              If you suspect unauthorized access or changes, use the verified
              <br className="hidden min-[1400px]:inline" /> support route promptly.
            </p>
          </div>

          {/* Right card: What to do now */}
          <div className="flex flex-col gap-[18px] rounded-[30px] bg-white p-6 shadow-[0_0_0_1px_#E2E9EE] sm:p-[32px]">
            <h3 className="font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
              What to do now
            </h3>

            <ol className="flex flex-col gap-[12px]">
              {WHAT_TO_DO_NOW.map((item, index) => (
                <li key={item} className="flex items-start gap-[12px]">
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[10px] bg-[#0B2236] font-mono text-[13px] leading-[20.15px] font-bold text-[#3FD3C2]">
                    {index + 1}
                  </span>
                  <span className="font-sans text-[16px] leading-[24.8px] font-normal text-[#0B2236]">
                    {item.split("\n").map((line, i, arr) => (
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
            </ol>

            <div className="flex flex-col gap-[12px] rounded-[16px] bg-[#EAF5F4] p-[16px]">
              <p className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                You don’t need to sign in to ask for help.
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/report-a-security-issue"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[12px] bg-[#0A7C78] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
                >
                  <Image
                    src="/domain-security/icons/icon-report-white.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                  <span>Report a security issue</span>
                </Link>
                <Link
                  href="/transfer-out"
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F7FAFB]"
                >
                  Transfer-out guidance
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-[10px]">
              <Image
                src="/domain-security/icons/icon-info-muted.svg"
                alt=""
                width={20}
                height={20}
                className="mt-[2px] shrink-0"
              />
              <p className="font-sans text-[14.5px] leading-[22.48px] font-normal text-[#4A5B6B]">
                We can’t promise every change can be reversed, but acting quickly gives you
                <br className="hidden min-[1400px]:inline" /> the best chance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
