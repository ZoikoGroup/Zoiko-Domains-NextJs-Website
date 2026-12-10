import Link from "next/link";
import { CONNECT_CARDS, COST_FACTORS } from "./data";

export default function CreatorsCostsConnectControl() {
  return (
    <>
      {/* 04 · Know what your domain will cost */}
      <section id="costs" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 pb-16 sm:px-12 lg:pb-[88px]">
          <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] p-7 sm:p-[52px]">
            <img
              src="/creators-professionals/bg-costs-dark.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(118deg, rgba(4, 24, 42, 0.96) 40%, rgba(4, 24, 42, 0.75) 100%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Know the recurring cost
                </p>
                <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]">
                  Know what your domain will cost.
                </h2>
                <p className="mt-3.5 text-[16px] leading-[1.6] text-[#E2E9EE]">
                  Review the registration term, renewal price, applicable fees
                  and taxes before you buy. Some names or extensions may have
                  different costs or eligibility.
                </p>

                <div className="mt-6">
                  <Link
                    href="/domains/pricing"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-6 py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    View domain pricing
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COST_FACTORS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[20px] border border-white/15 bg-white/[0.08] p-[19px] backdrop-blur-md"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#3FD3C2]/15">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-[22px] w-[22px]"
                      />
                    </span>
                    <h3 className="mt-3.5 text-[16.5px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.5] text-[#DCE6EE]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Register or keep */}
      <section
        id="new-or-existing"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Register or keep
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Start with a new name or keep the one you already use.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* New Name Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-8 lg:min-h-[480px]">
              <img
                src="/creators-professionals/register-new-parasol.webp"
                alt="A performer in an embroidered costume holding a parasol"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/45 to-transparent"
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.14em] text-[#3FD3C2]">
                  NEW NAME
                </p>
                <h3 className="mt-2 font-display text-[26px] font-extrabold text-white sm:text-[28px]">
                  Register a new name
                </h3>
                <p className="mt-2.5 max-w-[520px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  Check availability, review pricing and register through the
                  approved flow.
                </p>

                <div className="mt-5">
                  <Link
                    href="/domains/search"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-[26px] py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    <img
                      src="/creators-professionals/icons/icon-search-dark.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                    <span>Search domains</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Existing Name Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-8 lg:min-h-[480px]">
              <img
                src="/creators-professionals/register-existing-knitting.webp"
                alt="Hands knitting with soft yarn"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/50 to-transparent"
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.14em] text-[#3FD3C2]">
                  EXISTING NAME
                </p>
                <h3 className="mt-2 font-display text-[26px] font-extrabold text-white sm:text-[28px]">
                  Keep the one you already use
                </h3>
                <p className="mt-2.5 max-w-[540px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  You may be able to connect it to a website without moving
                  registrar. If transferring, check extension rules and DNS and
                  email continuity.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    href="/resources/guides/domain-transfer"
                    className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                  >
                    Read the transfer guide
                  </Link>

                  <Link
                    href="/domains/transfer"
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                  >
                    <span>Transfer a domain</span>
                    <img
                      src="/creators-professionals/icons/icon-arrow-right-cyan.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 06 · Connect your domain to your work */}
      <section id="connect" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Connect your work
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Connect your domain to your work.
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Use compatible portfolio platforms, websites or email services.
              Follow provider-specific DNS instructions; review changes before
              applying them.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            {/* Left Portrait Figure */}
            <figure className="relative h-[360px] overflow-hidden rounded-[30px] bg-[#0B2236] lg:h-[380px]">
              <img
                src="/creators-professionals/connect-portrait-shadow.webp"
                alt="A woman standing in dramatic light and shadow"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-[16px] bg-[#082036]/85 px-4 py-3.5 text-[14px] font-medium leading-[1.45] text-white backdrop-blur-sm">
                No credentials, automatic DNS changes or mailboxes are created
                from this page.
              </figcaption>
            </figure>

            {/* Right 2 Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {CONNECT_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex min-h-[280px] flex-col justify-between rounded-[22px] border border-[#E2E9EE] bg-white p-[22px] shadow-[0_10px_28px_rgba(11,34,54,0.04)] lg:min-h-[380px]"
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

                  <div className="mt-6">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
                    >
                      <span>{card.linkLabel}</span>
                      <img
                        src="/creators-professionals/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
