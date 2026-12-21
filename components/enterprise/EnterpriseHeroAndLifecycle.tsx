import Link from "next/link";
import {
  GOAL_CARDS,
  HERO_LIFECYCLE_NODES,
  LIFECYCLE_CARDS,
  ON_PAGE_ANCHORS,
} from "./data";

export default function EnterpriseHeroAndLifecycle() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#04182A] px-4 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 10% 0%, rgba(63, 211, 194, 0.18) 0%, rgba(63, 211, 194, 0) 60%)",
          }}
        />

        <div className="relative mx-auto max-w-[1376px] px-2 pb-16 pt-8 sm:px-12 lg:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#3FD3C2]/35 bg-[#3FD3C2]/10 px-[15px] py-[9px] font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#3FD3C2]">
                <img
                  src="/enterprise/icons/icon-enterprise-badge.svg"
                  alt=""
                  className="h-4 w-4"
                />
                <span>Enterprise domains</span>
              </span>

              <h1 className="mt-5 font-display text-[40px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[50px] xl:text-[58px]">
                Build a stronger foundation for your{" "}
                <span className="bg-gradient-to-r from-[#3FD3C2] to-[#BFEDE6] bg-clip-text text-transparent">
                  domain portfolio.
                </span>
              </h1>

              <p className="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#E1E9EF] sm:text-[19px]">
                Discuss your organization’s domain registration, transfer,
                renewal and DNS requirements with Zoiko Domains.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-[22px] gap-y-3">
                <a
                  href="#inquiry"
                  className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
                >
                  Discuss your requirements
                </a>

                <Link
                  href="/domains/pricing"
                  className="inline-flex items-center gap-2 py-2.5 text-[17px] font-bold text-[#3FD3C2] underline underline-offset-4 transition hover:text-[#5BE0D1]"
                >
                  <span>View domain pricing</span>
                  <img
                    src="/enterprise/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>

              <p className="mt-6 text-[15px] text-[#B9C7D2]">
                Existing customer with an urgent issue?{" "}
                <Link
                  href="/contact"
                  className="font-bold text-[#3FD3C2] underline underline-offset-4 transition hover:text-[#5BE0D1]"
                >
                  Use support instead
                </Link>
                .
              </p>
            </div>

            {/* Right Bento Photos + Floating Frosted Lifecycle Card */}
            <div className="relative grid grid-cols-1 gap-3 pb-16 sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] sm:grid-rows-[210px_210px] sm:pb-0">
              <figure className="h-[240px] overflow-hidden rounded-[24px] sm:row-span-2 sm:h-full">
                <img
                  src="/enterprise/hero-mountain-dusk.webp"
                  alt="A mountain range at dusk beneath a crescent moon"
                  className="h-full w-full object-cover"
                />
              </figure>

              <figure className="h-[180px] overflow-hidden rounded-[24px] sm:h-full">
                <img
                  src="/enterprise/hero-pine-snow.webp"
                  alt="Snow resting on dark green pine needles"
                  className="h-full w-full object-cover"
                />
              </figure>

              <figure className="h-[180px] overflow-hidden rounded-[24px] sm:h-full">
                <img
                  src="/enterprise/hero-lavender-rows.webp"
                  alt="Neat rows of lavender in bloom"
                  className="h-full w-full object-cover"
                />
              </figure>

              {/* Floating Frosted Lifecycle Card */}
              <div
                aria-label="Illustrative domain lifecycle: register, transfer, renew and connect."
                className="relative z-10 -mt-12 mx-auto w-[94%] max-w-[334px] rounded-[22px] border border-white/22 bg-[#082036]/85 p-[17px] shadow-[0_30px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:absolute sm:-bottom-5 sm:-left-7 sm:mt-0 sm:w-[334px]"
              >
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#3FD3C2]">
                    Domain lifecycle
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B544]">
                    Illustrative
                  </span>
                </div>

                <ol className="grid grid-cols-2 gap-2">
                  {HERO_LIFECYCLE_NODES.map((node) => (
                    <li
                      key={node.num}
                      className="flex items-center gap-2 rounded-[12px] border border-white/12 bg-white/[0.06] px-2.5 py-2"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#3FD3C2]">
                        {node.num}
                      </span>
                      <span className="text-[13.5px] font-bold text-white">
                        {node.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Anchor Bar */}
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

      {/* 01 · Goals */}
      <section id="goals" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Your goal
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              What would you like to achieve?
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {GOAL_CARDS.map((card) => (
              <li key={card.num}>
                <Link
                  href={card.href}
                  className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[26px] p-6"
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/45 to-transparent"
                  />

                  <div className="relative z-10">
                    <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#3FD3C2]">
                      {card.num} · {card.tag}
                    </p>
                    <h3 className="mt-2 font-display text-[22px] font-extrabold leading-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.55] text-[#DCE6EE]">
                      {card.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2]">
                      <span>{card.linkLabel}</span>
                      <img
                        src="/enterprise/icons/icon-arrow-right-cyan.svg"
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

      {/* 02 · Domain lifecycle */}
      <section
        id="lifecycle"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Domain lifecycle
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Manage the full domain lifecycle.
            </h2>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_CARDS.map((item) => (
              <li key={item.num}>
                <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE6EE] bg-white shadow-[0_8px_24px_rgba(11,34,54,0.04)]">
                  <div className="relative h-[168px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[12px] font-bold text-[#0B2236]">
                      {item.num}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-[19px] font-extrabold text-[#0B2236]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.55] text-[#33475A]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0A6662] transition hover:underline"
                      >
                        <span>{item.linkLabel}</span>
                        <img
                          src="/enterprise/icons/icon-arrow-right-teal.svg"
                          alt=""
                          className="h-[18px] w-[18px]"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
