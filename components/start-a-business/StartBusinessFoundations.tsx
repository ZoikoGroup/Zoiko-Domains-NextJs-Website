import Link from "next/link";
import {
  COST_STEPS,
  ESSENTIALS_CARDS,
  NAMING_TIPS,
  STARTING_POINTS,
} from "./data";

export default function StartBusinessFoundations() {
  return (
    <>
      {/* 01 · Choose your starting point */}
      <section
        id="starting-point"
        className="scroll-mt-24 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Choose your starting point
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Where are you starting from?
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.6] text-[#33475A]">
              Pick the path that fits. You can always come back to the others.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STARTING_POINTS.map((card) => (
              <li key={card.num}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#E2E9EE] bg-white shadow-[0_10px_28px_rgba(11,34,54,0.04)] transition hover:border-[#0A7C78]/40"
                >
                  <div className="relative h-[220px] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[12px] font-extrabold text-[#0B2236] shadow-xs">
                      {card.num}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-[20px] font-extrabold text-[#0B2236]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.55] text-[#33475A]">
                        {card.description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662]">
                      <span>{card.linkLabel}</span>
                      <img
                        src="/start-a-business/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · Understand the essentials */}
      <section
        id="essentials"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[760px]">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                Understand the essentials
              </p>
              <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
                Domain, website and email — three different things.
              </h2>
            </div>

            <span className="inline-flex rounded-full bg-[#0B2236] px-[18px] py-3 text-[14.5px] font-bold text-white">
              These are separate choices.
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[30px] border border-[#DCE6EE] bg-white shadow-[0_14px_36px_rgba(11,34,54,0.05)] lg:grid-cols-3">
            {ESSENTIALS_CARDS.map((pillar, index) => (
              <article
                key={pillar.num}
                className={`flex flex-col p-7 ${
                  index > 0
                    ? "border-t border-[#E2E9EE] lg:border-l lg:border-t-0"
                    : ""
                }`}
              >
                <div className="relative h-[180px] overflow-hidden rounded-[20px]">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-sm">
                    <img
                      src={pillar.icon}
                      alt=""
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                </div>

                <p className="mt-5 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A6662]">
                  {pillar.num} · {pillar.tag}
                </p>
                <h3 className="mt-2 font-display text-[20px] font-extrabold text-[#0B2236]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#33475A]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-5 text-[14.5px] leading-[1.6] text-[#4A5B6B]">
            Registering a domain doesn’t register your business, include a
            website or set up email. Business registration, tax and licensing are
            separate matters.
          </p>
        </div>
      </section>

      {/* 03 · Choose your name & Plan your costs */}
      <section id="name-costs" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left White Card: Choose your name */}
            <article className="flex flex-col overflow-hidden rounded-[30px] border border-[#E2E9EE] bg-white shadow-[0_14px_36px_rgba(11,34,54,0.05)]">
              <img
                src="/start-a-business/naming-red-beans.webp"
                alt="Red beans drying on a woven tray in a garden"
                className="h-[200px] w-full object-cover"
              />

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-[30px]">
                <div>
                  <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
                    Choose your name
                  </p>
                  <h2 className="mt-2 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B2236] sm:text-[34px]">
                    Choose a name that can grow with you.
                  </h2>

                  <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {NAMING_TIPS.map((tip) => (
                      <li
                        key={tip.num}
                        className="rounded-[18px] bg-[#F2F5F7] p-4"
                      >
                        <p className="font-mono text-[12px] font-extrabold text-[#0A6662]">
                          {tip.num}
                        </p>
                        <h3 className="mt-1.5 text-[15.5px] font-bold text-[#0B2236]">
                          {tip.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.5] text-[#33475A]">
                          {tip.description}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6">
                  <Link
                    href="/domains/pricing"
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0A6662] transition hover:underline"
                  >
                    <span>Compare domain extensions</span>
                    <img
                      src="/start-a-business/icons/icon-arrow-right-teal.svg"
                      alt=""
                      className="h-[18px] w-[18px]"
                    />
                  </Link>

                  <p className="mt-3 text-[13.5px] leading-[1.55] text-[#4A5B6B]">
                    An available domain can still conflict with someone else’s
                    rights. This isn’t legal advice or trademark clearance.
                  </p>
                </div>
              </div>
            </article>

            {/* Right Dark Card: Plan your costs */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#0B2236] p-7 sm:p-8">
              <img
                src="/start-a-business/costs-dark-bg.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(11, 34, 54, 0.75) 0%, rgba(11, 34, 54, 0.97) 100%)",
                }}
              />

              <div className="relative z-10">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Plan your costs
                </p>
                <h2 className="mt-2 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[34px]">
                  Know what your domain will cost.
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#E2E9EE]">
                  Check the initial registration price, the renewal price, the
                  term and any applicable fees. Transfer and recovery costs may
                  differ.
                </p>

                {/* Vertical Timeline List */}
                <ol className="mt-7 space-y-5">
                  {COST_STEPS.map((item, idx) => (
                    <li key={item.title} className="relative flex gap-4">
                      {idx < COST_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[14px] top-8 bottom-[-20px] w-[2px] bg-[#3FD3C2]/35"
                        />
                      )}
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#3FD3C2]/45 bg-[#04182A]">
                        <img
                          src={item.icon}
                          alt=""
                          className="h-[15px] w-[15px]"
                        />
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="relative z-10 mt-8">
                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-6 py-3 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  View domain pricing
                </Link>
                <p className="mt-3.5 text-[13.5px] text-[#B9C7D2]">
                  Exact prices for your market are shown on the pricing page,
                  never here.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
