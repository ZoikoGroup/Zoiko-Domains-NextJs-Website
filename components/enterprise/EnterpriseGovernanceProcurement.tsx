import Link from "next/link";
import {
  CONNECTION_CARDS,
  GOVERNANCE_CARDS,
  PROCUREMENT_CARDS,
  PROTECTION_OPTIONS,
} from "./data";

export default function EnterpriseGovernanceProcurement() {
  return (
    <>
      {/* 03 · Continuity & control */}
      <section
        id="governance"
        className="scroll-mt-24 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1376px] grid-cols-1 items-stretch gap-[22px] px-2 py-16 sm:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-[88px]">
          {/* Left Lynx Image */}
          <figure className="h-[360px] overflow-hidden rounded-[30px] bg-[#0B2236] lg:h-[574px]">
            <img
              src="/enterprise/governance-lynx-forest.webp"
              alt="A watchful lynx standing among forest trees"
              className="h-full w-full object-cover"
            />
          </figure>

          {/* Right Governance 2x2 Cards */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                Continuity &amp; control
              </p>
              <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
                Plan for continuity and control.
              </h2>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GOVERNANCE_CARDS.map((card) => (
                  <li
                    key={card.title}
                    className="rounded-[20px] border border-[#E2E9EE] bg-white p-5 shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#0B2236]">
                      <img
                        src={card.icon}
                        alt=""
                        className="h-[22px] w-[22px]"
                      />
                    </span>

                    <h3 className="mt-3.5 font-display text-[17.5px] font-extrabold text-[#0B2236]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#33475A]">
                      {card.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <p className="text-[14.5px] text-[#4A5B6B]">
                These are requirements to discuss — not features promised by
                this page.
              </p>
              <a
                href="#inquiry"
                className="mt-4 inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15.5px] font-extrabold text-white transition hover:bg-[#0A6662]"
              >
                Discuss your requirements
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Protection */}
      <section
        id="protection"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1376px] grid-cols-1 items-stretch gap-[22px] px-2 py-16 sm:px-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-[88px]">
          {/* Left Protection Options List */}
          <div>
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Protection
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Understand your protection options.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Account security, transfer locks, supported DNSSEC and privacy —
              each a separate control.
            </p>

            <ul className="mt-6 space-y-3">
              {PROTECTION_OPTIONS.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-[18px] border border-[#DCE6EE] bg-white px-5 py-4 shadow-[0_8px_24px_rgba(11,34,54,0.04)] transition hover:border-[#0A7C78]/40"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                        <img
                          src={item.icon}
                          alt=""
                          className="h-[22px] w-[22px]"
                        />
                      </span>
                      <div>
                        <p className="text-[16px] font-bold text-[#0B2236]">
                          {item.title}
                        </p>
                        <p className="text-[14px] text-[#4A5B6B]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <img
                      src="/enterprise/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[14px] leading-[1.55] text-[#4A5B6B]">
              Availability of each control depends on the extension and
              configuration. Don’t assume registry lock or advanced protections
              are included.
            </p>
          </div>

          {/* Right Beetle Branch Photo */}
          <figure className="h-[360px] overflow-hidden rounded-[30px] bg-[#0B2236] lg:h-[584px]">
            <img
              src="/enterprise/protection-beetle-branch.webp"
              alt="An armored rhinoceros beetle on a pine branch"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Connections */}
      <section className="bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Connections
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Connect the services you choose.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CONNECTION_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-[22px] border border-[#E2E9EE] bg-white p-6 shadow-[0_8px_24px_rgba(11,34,54,0.04)]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8F5F3]">
                    <img
                      src={card.icon}
                      alt=""
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <h3 className="mt-4 font-display text-[20px] font-extrabold text-[#0B2236]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#33475A]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src="/enterprise/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · Procurement */}
      <section
        id="procurement"
        className="scroll-mt-24 bg-white px-4 pb-16 sm:px-8 sm:pb-[88px]"
      >
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] p-7 sm:p-[52px]">
            <img
              src="/enterprise/procurement-dark-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(111deg, rgba(4, 24, 42, 0.96) 40%, rgba(4, 24, 42, 0.72) 100%)",
              }}
            />

            <div className="relative z-10">
              <div className="max-w-[760px]">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Procurement
                </p>
                <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px]">
                  Make informed procurement decisions.
                </h2>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PROCUREMENT_CARDS.map((card) => (
                  <article
                    key={card.title}
                    className="flex flex-col justify-between rounded-[20px] border border-white/15 bg-white/[0.08] p-[21px] backdrop-blur-md"
                  >
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#3FD3C2]/15">
                        <img
                          src={card.icon}
                          alt=""
                          className="h-6 w-6"
                        />
                      </span>
                      <h3 className="mt-3.5 text-[16.5px] font-bold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#E1E9EF]">
                        {card.description}
                      </p>
                    </div>

                    {card.href && card.linkLabel && (
                      <div className="mt-4">
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#3FD3C2] transition hover:underline"
                        >
                          <span>{card.linkLabel}</span>
                          <img
                            src="/enterprise/icons/icon-arrow-right-cyan.svg"
                            alt=""
                            className="h-[18px] w-[18px]"
                          />
                        </Link>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <p className="mt-6 text-[14px] leading-[1.6] text-[#B9C7D2]">
                Published prices and terms apply unless a separate commercial
                proposal is individually agreed. Ask which services, terms and
                support options apply to your organization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
