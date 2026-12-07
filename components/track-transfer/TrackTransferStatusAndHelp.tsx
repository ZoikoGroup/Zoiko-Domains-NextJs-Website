import Link from "next/link";
import { REFERENCE_STEPS, TRANSFER_STATUS_CARDS } from "./data";

export default function TrackTransferStatusAndHelp() {
  return (
    <>
      {/* Section 02: Status guide */}
      <section className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto grid max-w-[1376px] gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Left Vertical Alpine Photo Card */}
          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-7 lg:min-h-[576px]">
            <img
              src="/track-transfer/card-status-alpine.webp"
              alt="A snowy alpine village below jagged rock peaks at sunrise"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4, 24, 42, 0) 35%, rgba(4, 24, 42, 0.92) 100%)",
              }}
            />

            <div className="relative z-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                Status guide
              </p>
              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[40px]">
                What each status means
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.55] text-[#DCE6EE]">
                Every label comes from real evidence. We don’t skip ahead, show
                a percentage or guess a finish date.
              </p>
            </div>
          </div>

          {/* Right 3x3 Status Cards Grid */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSFER_STATUS_CARDS.map((card) => (
              <li
                key={card.title}
                className={`flex flex-col gap-2 rounded-[18px] p-4 ${card.bgClass}`}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={card.icon}
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                  <h3 className="text-[16px] font-bold text-[#0B2236]">
                    {card.title}
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.5] text-[#33475A]">
                  {card.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 03: Where your transfer reference lives */}
      <section className="bg-[#E6EEF4] px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto grid max-w-[1376px] items-center gap-10 px-2 sm:px-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left Checklist Cards */}
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Can’t find your reference?
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Where your transfer reference lives
            </h2>

            <ol className="mt-5 space-y-3">
              {REFERENCE_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-3.5 rounded-[18px] bg-white p-4 shadow-[0_0_0_1px_#E2E9EE]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E3F4EF] font-mono text-[14px] font-bold text-[#0A6662]">
                    {step.num}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-[16px] font-bold text-[#0B2236]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[#4A5B6B]">
                      {step.hasSupportLink ? (
                        <>
                          <Link
                            href="/help-support-dashboard"
                            className="font-semibold text-[#0A6662] underline hover:text-[#0A7C78]"
                          >
                            Contact Support
                          </Link>
                          . Never send your authorization code by email or chat.
                        </>
                      ) : (
                        step.description
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Lake Boat Photo Card */}
          <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[30px] p-5 lg:min-h-[464px]">
            <img
              src="/track-transfer/card-reference-boat.webp"
              alt="A small rowing boat moored on a calm lake lined with autumn trees"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="relative z-10 rounded-[18px] bg-white/93 px-[18px] py-4 shadow-sm backdrop-blur-sm">
              <p className="font-mono text-[12px] tracking-[0.08em] text-[#4A5B6B]">
                SUBJECT LINE TO LOOK FOR
              </p>
              <p className="mt-1 text-[16px] font-extrabold text-[#0B2236]">
                Your Zoiko Domains transfer TR-••••••
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Bottom Help CTA */}
      <section className="bg-[#E6EEF4] px-4 pb-[88px] sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="relative overflow-hidden rounded-[30px] bg-[#0B2236] px-7 py-12 sm:px-14 sm:py-16">
            <img
              src="/track-transfer/cta-transfer-help.webp"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(124deg, rgba(4, 24, 42, 0.96) 30%, rgba(4, 24, 42, 0.5) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-start gap-7">
              <div>
                <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[42px]">
                  Need help with a transfer?
                </h2>
                <p className="mt-2.5 max-w-[540px] text-[16px] leading-[1.55] text-[#DCE6EE]">
                  Have your transfer reference ready. We’ll never ask for your
                  authorization code or password.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/help-support-dashboard"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[16px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  Contact Support
                </Link>
                <Link
                  href="/transfer-guide"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Transfer guide
                </Link>
                <Link
                  href="/help-support-dashboard"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  Transfer FAQs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
