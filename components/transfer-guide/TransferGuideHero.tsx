import Link from "next/link";
import { BRIDGE_CARDS, HERO_SUMMARY_STEPS } from "./data";

export default function TransferGuideHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        <img
          src="/transfer-guide/bg-hero-guide.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(109deg, rgba(4, 24, 42, 0.95) 0%, rgba(4, 24, 42, 0.78) 50%, rgba(4, 24, 42, 0.4) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1376px] px-2 pb-[150px] pt-7 sm:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {/* Left Editorial Hero Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px]">
                <span className="h-2 w-2 rounded-full bg-[#3FD3C2] shadow-[0_0_12px_#3FD3C2]" />
                <span className="font-mono text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#3FD3C2]">
                  Transfer guide
                </span>
              </span>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[56px] xl:text-[64px]">
                How to transfer{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] via-[#BFEDE6] to-[#F2B544] bg-clip-text text-transparent">
                  a
                  <br />
                  domain
                </span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#E1E9EF] sm:text-[19px]">
                Move your domain registration with a clear understanding of the
                requirements, costs and next steps.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <Link
                  href="/domains/transfer"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[17px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Check transfer eligibility
                </Link>

                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center gap-2 py-2.5 text-[16px] font-bold text-[#3FD3C2] underline hover:text-white"
                >
                  <span>See transfer pricing</span>
                  <img
                    src="/transfer-guide/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>

                <Link
                  href="https://app.zoikodomains.com/login"
                  className="inline-flex items-center gap-2 py-2.5 text-[16px] font-bold text-white underline hover:text-[#BFEDE6]"
                >
                  <span>Track a Transfer</span>
                  <img
                    src="/transfer-guide/icons/icon-arrow-right-white.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </div>

            {/* Right Glass Summary Card */}
            <aside className="rounded-[28px] border border-white/20 bg-[#082036]/58 p-[25px] shadow-[0_40px_90px_0_rgba(0,0,0,0.4)] backdrop-blur-[18px]">
              <h2 className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#BFEDE6]">
                In short
              </h2>

              <p className="mt-3 text-[16px] leading-[1.6] text-[#EAF1F5]">
                A domain transfer moves the <strong>registration</strong> of an
                eligible domain from one registrar to another. It doesn’t move
                your website files, email or ownership — those are separate.
              </p>

              <ol className="mt-5 flex flex-col gap-2">
                {HERO_SUMMARY_STEPS.map((step) => (
                  <li key={step.num}>
                    <Link
                      href={step.href}
                      className="flex items-center gap-3.5 rounded-[14px] border border-white/14 bg-white/6 px-[13px] py-[19px] transition hover:bg-white/10"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3FD3C2] text-[15px] font-extrabold text-[#0B2236]">
                        {step.num}
                      </span>
                      <span className="text-[16px] font-bold text-white">
                        {step.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* Overlapping Floating 3-Card Summary Row */}
      <div className="bg-[#F2F6F8] px-4 sm:px-8">
        <div className="relative z-20 mx-auto -mt-[86px] max-w-[1376px] px-2 sm:px-12">
          <div className="grid gap-4 md:grid-cols-3">
            {BRIDGE_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-[22px] bg-white p-[22px] shadow-[0_24px_60px_0_rgba(11,34,54,0.1),0_0_0_1px_#E2E9EE]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#0B2236]">
                  <img
                    src={card.icon}
                    alt=""
                    className="h-[22px] w-[22px]"
                  />
                </span>
                <div>
                  <h3 className="text-[19px] font-extrabold leading-[1.5] tracking-[-0.02em] text-[#0B2236]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.55] text-[#33475A]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3.5 text-center text-[15px] font-bold text-[#33475A]">
            Rules vary by extension — check before committing.
          </p>
        </div>
      </div>
    </>
  );
}
