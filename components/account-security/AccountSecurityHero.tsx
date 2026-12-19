import Link from "next/link";
import { HERO_CHECKLIST_ITEMS, ON_PAGE_ANCHORS } from "./data";

export default function AccountSecurityHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        {/* Radial turquoise ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-72 -top-80 h-[700px] w-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(63, 211, 194, 0.2) 0%, rgba(63, 211, 194, 0) 65%)",
          }}
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-14 pt-6 sm:px-12 lg:pb-[60px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px] font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#3FD3C2]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_rgba(63,211,194,1)]"
                />
                <span>Account security</span>
              </span>

              <h1 className="mt-5 font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[52px] xl:text-[60px]">
                Protect your account.
                <br />
                <span className="text-[#3FD3C2]">Protect your domains.</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-[#E2E9EE] sm:text-[19px]">
                Learn how to secure sign-in, review account access and recover
                safely.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  <img
                    src="/account-security/icons/icon-shield-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Review account security</span>
                </Link>

                <a
                  href="#protection-topics"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-[22px] py-[12.5px] text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Learn how to protect your account
                </a>
              </div>

              <p className="mt-5 text-[15px] text-[#B9C7D2]">
                Can’t sign in?{" "}
                <Link
                  href="https://app.zoikodomains.com/login"
                  className="font-bold text-[#3FD3C2] underline underline-offset-4 transition hover:text-[#5BE0D1]"
                >
                  Recover access
                </Link>
              </p>
            </div>

            {/* Right Towers Figure + Overlapping Glass Checklist */}
            <figure className="relative mx-auto w-full max-w-[520px] pb-8 sm:pb-0 lg:h-[380px]">
              <div className="h-[300px] overflow-hidden rounded-[30px] sm:ml-14 sm:h-[380px]">
                <img
                  src="/account-security/hero-glass-towers.webp"
                  alt="Glass office towers reflecting a cloudy sky"
                  className="h-full w-full object-cover"
                />
              </div>

              <figcaption className="relative z-10 -mt-20 mx-auto w-[92%] max-w-[358px] rounded-[22px] border border-white/22 bg-[#04182A]/75 p-[19px] shadow-[0_30px_70px_rgba(0,0,0,0.4)] backdrop-blur-md sm:absolute sm:bottom-5 sm:left-0 sm:mt-0 sm:w-[358px]">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3FD3C2]">
                    Security checklist
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B544]">
                    Illustrative
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {HERO_CHECKLIST_ITEMS.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-[14px] border border-white/12 bg-white/[0.06] px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#3FD3C2]/15">
                          <img
                            src={item.icon}
                            alt=""
                            className="h-[18px] w-[18px]"
                          />
                        </span>
                        <span className="text-[14px] font-bold text-white">
                          {item.label}
                        </span>
                      </div>

                      <span className="font-mono text-[12px] font-semibold text-[#BFEDE6]">
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sticky Sub-navigation */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-20 border-b border-[#E2E9EE] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[1376px] px-4 sm:px-20">
          <ol className="flex items-center gap-1.5 overflow-x-auto py-2.5 sm:px-4">
            {ON_PAGE_ANCHORS.map((item) => (
              <li key={item.num} className="shrink-0">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition hover:bg-[#EAF5F4]"
                >
                  <span className="font-mono text-[12px] font-bold text-[#0A7C78]">
                    {item.num}
                  </span>
                  <span className="text-[14.5px] font-bold text-[#0B2236]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
