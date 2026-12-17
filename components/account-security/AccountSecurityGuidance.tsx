import Link from "next/link";
import {
  PROTECTION_TOPICS,
  SEPARATE_CONTROLS_LINKS,
  THREE_STEPS,
} from "./data";

export default function AccountSecurityGuidance() {
  return (
    <>
      {/* Recovery Alert Card + 01 · Protection topics */}
      <section className="bg-[#F2F5F7] px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pt-10 sm:px-12">
          {/* Amber Highlighted Alert Banner */}
          <div className="flex flex-col justify-between gap-5 rounded-[26px] bg-white p-6 shadow-[0_24px_60px_rgba(11,34,54,0.1),0_0_0_2px_#E3B45A] sm:px-[30px] sm:py-7 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#FFF6E6]">
                <img
                  src="/account-security/icons/icon-warning-amber.svg"
                  alt=""
                  className="h-[26px] w-[26px]"
                />
              </span>

              <div>
                <h2 className="font-display text-[20px] font-extrabold text-[#0B2236]">
                  Can’t sign in or suspect unauthorized access?
                </h2>
                <p className="mt-1 text-[15px] leading-[1.55] text-[#33475A]">
                  Recover access through the verified sign-in flow, or contact
                  support if you need help.
                </p>
                <p className="mt-1 text-[14.5px] font-bold text-[#8A1C12]">
                  Never share your password, verification code or recovery code.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <Link
                href="https://app.zoikodomains.com/login"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0A6662]"
              >
                Recover access
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>

        {/* 01 · Six habits that keep your account safe */}
        <div
          id="protection-topics"
          className="scroll-mt-24 mx-auto max-w-[1376px] px-2 pb-16 pt-16 sm:px-12 lg:pb-[88px]"
        >
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Protection topics
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Six habits that keep your account safe.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Short, practical guidance. Available methods depend on your
              account policy.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROTECTION_TOPICS.map((item) => (
              <li key={item.title}>
                <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE6EE] bg-white shadow-[0_8px_24px_rgba(11,34,54,0.04)]">
                  <div className="relative h-[165px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E9EE] bg-white shadow-sm">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-[22px] w-[22px]"
                      />
                    </span>
                  </div>

                  <div className="flex-1 px-5 pb-6 pt-8">
                    <h3 className="font-display text-[19px] font-extrabold text-[#0B2236]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#33475A]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · Protect your account in three steps */}
      <section
        id="three-steps"
        className="scroll-mt-24 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Three steps
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Protect your account in three steps.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            {/* Left Ordered Step List */}
            <div>
              <ol className="space-y-3.5">
                {THREE_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="flex items-start gap-4 rounded-[22px] border border-[#E2E9EE] bg-white p-5 shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF5F4] font-mono text-[15px] font-extrabold text-[#0A7C78]">
                      {step.num}
                    </span>

                    <div>
                      <h3 className="font-display text-[18px] font-extrabold text-[#0B2236]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#33475A]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex flex-wrap items-center gap-3.5">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0A6662]"
                >
                  Review account security
                </Link>
                <span className="text-[14.5px] text-[#4A5B6B]">
                  Sign-in required. Nothing changes until you confirm.
                </span>
              </div>
            </div>

            {/* Right Separate Controls Aside Card */}
            <aside className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#04182A] p-[26px] lg:min-h-[512px]">
              <img
                src="/account-security/aside-snow-peak.webp"
                alt="A snow-covered mountain peak"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.15) 10%, rgba(4, 24, 42, 0.93) 55%)",
                }}
              />

              <div className="relative z-10">
                <p className="font-mono text-[12.5px] tracking-[0.12em] text-[#3FD3C2]">
                  SEPARATE CONTROLS
                </p>
                <h3 className="mt-2 font-display text-[22px] font-extrabold leading-[1.25] tracking-[-0.02em] text-white">
                  Your domains have their own protections.
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#DCE6EE]">
                  Securing your account doesn’t change domain settings. Review
                  both after any security concern.
                </p>

                <ul className="mt-5 space-y-0.5 border-t border-white/15 pt-3">
                  {SEPARATE_CONTROLS_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between rounded-[10px] px-2 py-2.5 text-[15px] font-bold text-white transition hover:bg-white/10"
                      >
                        <span>{item.label}</span>
                        <img
                          src="/account-security/icons/icon-arrow-right-cyan.svg"
                          alt=""
                          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
