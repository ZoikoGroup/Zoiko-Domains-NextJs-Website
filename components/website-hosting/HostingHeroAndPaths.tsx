import Link from "next/link";
import { ON_PAGE_ANCHORS } from "./data";

export default function HostingHeroAndPaths() {
  return (
    <>
      {/* Hero */}
      <section
        className="px-4 sm:px-8"
        style={{
          background:
            "linear-gradient(180deg, rgba(234, 245, 244, 1) 0%, rgba(247, 250, 251, 1) 70%, rgba(255, 255, 255, 1) 100%)",
        }}
      >
        <div className="mx-auto max-w-[1376px] px-2 pb-16 pt-6 sm:px-12 lg:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            {/* Left Copy Column */}
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-2 font-mono text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#0A6662] shadow-[0_0_0_1px_#BFE3DE]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#0A7C78]"
                />
                <span>Website &amp; hosting</span>
              </span>

              <h1 className="mt-5 font-display text-[42px] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B2236] sm:text-[52px] xl:text-[60px]">
                Give your website a{" "}
                <span className="text-[#0A7C78]">
                  place
                  <br />
                  to grow.
                </span>
              </h1>

              <p className="mt-5 max-w-[580px] text-[17px] leading-[1.6] text-[#33475A] sm:text-[18.5px]">
                Start with a domain name, then connect it to the website or
                hosting service you choose. Keep control of your domain as your
                needs change.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/domains/search"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-[26px] py-[13.5px] text-[16.5px] font-extrabold text-white transition hover:bg-[#0A6662]"
                >
                  <img
                    src="/website-hosting/icons/icon-search-white.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Find your domain</span>
                </Link>

                <a
                  href="#connect"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] border border-[#C9D5DE] bg-white px-6 py-[12.5px] text-[16px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
                >
                  <img
                    src="/website-hosting/icons/icon-connect-dark.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span>Connect your domain</span>
                </a>
              </div>

              <p className="mt-5 text-[15px] text-[#4A5B6B]">
                You don’t need to buy hosting to register a domain.{" "}
                <Link
                  href="/domains/pricing"
                  className="font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
                >
                  See domain pricing
                </Link>
              </p>
            </div>

            {/* Right Elevated Photo + How It Connects Card */}
            <figure className="relative h-[460px] overflow-hidden rounded-[34px] bg-[#0B2236] shadow-[0_30px_70px_rgba(11,34,54,0.18)] lg:h-[540px]">
              <img
                src="/website-hosting/hero-valley-house.webp"
                alt="A small house in a green valley beneath mountains"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0) 35%, rgba(4, 24, 42, 0.55) 100%)",
                }}
              />

              <figcaption className="absolute inset-x-4 bottom-4 rounded-[22px] bg-white/95 p-4 shadow-[0_20px_50px_rgba(4,24,42,0.3)] backdrop-blur-sm">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4A5B6B]">
                    How it connects
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A5300]">
                    Illustrative
                  </span>
                </div>

                {/* 3-Node Horizontal Flow */}
                <ol className="flex items-center justify-between gap-1.5">
                  <li className="flex-1 rounded-[14px] bg-[#0B2236] p-2.5 text-center">
                    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-[8px] bg-white/10">
                      <img
                        src="/website-hosting/icons/icon-card-domain.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <p className="mt-1.5 text-[12px] font-bold text-white">
                      Domain
                    </p>
                    <p className="text-[11px] font-medium text-[#BFEDE6]">
                      studio.example
                    </p>
                  </li>

                  <li aria-hidden="true" className="shrink-0 px-0.5">
                    <img
                      src="/website-hosting/icons/icon-arrow-step.svg"
                      alt=""
                      className="h-4 w-4"
                    />
                  </li>

                  <li className="flex-1 rounded-[14px] bg-[#F2F5F7] p-2.5 text-center">
                    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-[8px] bg-white">
                      <img
                        src="/website-hosting/icons/icon-card-dns.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <p className="mt-1.5 text-[12px] font-bold text-[#0B2236]">
                      DNS
                    </p>
                    <p className="text-[11px] font-medium text-[#4A5B6B]">
                      records
                    </p>
                  </li>

                  <li aria-hidden="true" className="shrink-0 px-0.5">
                    <img
                      src="/website-hosting/icons/icon-arrow-step.svg"
                      alt=""
                      className="h-4 w-4"
                    />
                  </li>

                  <li className="flex-1 rounded-[14px] bg-[#F2F5F7] p-2.5 text-center">
                    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-[8px] bg-white">
                      <img
                        src="/website-hosting/icons/icon-card-host.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <p className="mt-1.5 text-[12px] font-bold text-[#0B2236]">
                      Website host
                    </p>
                    <p className="text-[11px] font-medium text-[#4A5B6B]">
                      your choice
                    </p>
                  </li>
                </ol>

                <div className="mt-2.5 flex items-center gap-2 rounded-[12px] border border-dashed border-[#C9D5DE] px-3 py-2">
                  <img
                    src="/website-hosting/icons/icon-card-email.svg"
                    alt=""
                    className="h-4 w-4 shrink-0"
                  />
                  <span className="text-[12.5px] font-semibold text-[#33475A]">
                    Email is a separate, independent path
                  </span>
                </div>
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

      {/* 01 · Domain vs hosting */}
      <section
        id="domain-vs-hosting"
        className="scroll-mt-24 bg-white px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[780px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Domain vs hosting
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              A domain is your address. Hosting is where your website lives.
            </h2>
          </div>

          <div className="mt-8 flex flex-col items-stretch gap-5 lg:flex-row lg:items-center lg:gap-0">
            {/* Domain Card */}
            <article className="relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden rounded-[30px] p-7 lg:min-h-[450px]">
              <img
                src="/website-hosting/domain-wooden-walkway.webp"
                alt="A wooden walkway leading through autumn trees"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/40 to-transparent"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                  <img
                    src="/website-hosting/icons/icon-pill-address.svg"
                    alt=""
                    className="h-4 w-4"
                  />
                  <span>The address</span>
                </span>
                <h3 className="mt-3 font-display text-[28px] font-extrabold text-white sm:text-[32px]">
                  Domain name
                </h3>
                <p className="mt-2 max-w-[460px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  A domain helps people find your site. It’s the address they
                  type.
                </p>
                <Link
                  href="/domains/pricing"
                  className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                >
                  <span>Domain pricing</span>
                  <img
                    src="/website-hosting/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </article>

            {/* Center ≠ Pill Divider */}
            <div className="z-10 flex items-center justify-center lg:w-16">
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#0B2236] font-display text-[17px] font-extrabold text-[#3FD3C2] shadow-[0_10px_24px_rgba(4,24,42,0.25)]">
                ≠
              </span>
            </div>

            {/* Hosting Card */}
            <article className="relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden rounded-[30px] p-7 lg:min-h-[450px]">
              <img
                src="/website-hosting/hosting-wooden-barn.webp"
                alt="A weathered wooden barn standing in an open field"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04182A]/95 via-[#04182A]/40 to-transparent"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                  <img
                    src="/website-hosting/icons/icon-pill-host.svg"
                    alt=""
                    className="h-4 w-4"
                  />
                  <span>Where it lives</span>
                </span>
                <h3 className="mt-3 font-display text-[28px] font-extrabold text-white sm:text-[32px]">
                  Website hosting
                </h3>
                <p className="mt-2 max-w-[460px] text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                  Hosting provides the infrastructure or service that delivers
                  your site’s content.
                </p>
                <a
                  href="#connect"
                  className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold text-[#3FD3C2] transition hover:underline"
                >
                  <span>Connection steps</span>
                  <img
                    src="/website-hosting/icons/icon-arrow-right-cyan.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </a>
              </div>
            </article>
          </div>

          <div className="mt-6">
            <span className="inline-flex rounded-[16px] bg-[#E6EEF4] px-[18px] py-3.5 text-[15px] font-bold text-[#0A4F4C]">
              You can register a domain without buying hosting.
            </span>
          </div>
        </div>
      </section>

      {/* 02 · Choose your starting point */}
      <section
        id="starting-point"
        className="scroll-mt-24 bg-[#E6EEF4] px-4 sm:px-8"
      >
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Choose your path
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Choose your starting point.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* New Domain Card */}
            <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#DCE6EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.05)]">
              <img
                src="/website-hosting/path-new-kite.webp"
                alt="A child flying a kite in a sunny field"
                className="h-[220px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A6662]">
                    New domain
                  </p>
                  <h3 className="mt-2 font-display text-[24px] font-extrabold text-[#0B2236]">
                    I need a domain
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#33475A]">
                    Search for a name and review registration and renewal prices
                    before you buy.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/domains/search"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0A6662]"
                  >
                    <img
                      src="/website-hosting/icons/icon-search-white.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                    <span>Find your domain</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Existing Domain Card */}
            <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#DCE6EE] bg-white shadow-[0_12px_32px_rgba(11,34,54,0.05)]">
              <img
                src="/website-hosting/path-existing-train.webp"
                alt="A yellow train crossing a bridge under autumn leaves"
                className="h-[220px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A6662]">
                    Existing domain
                  </p>
                  <h3 className="mt-2 font-display text-[24px] font-extrabold text-[#0B2236]">
                    I already have a domain
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#33475A]">
                    Use your hosting provider’s instructions to connect it. You
                    may not need to transfer your registration.
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href="#connect"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0A6662]"
                  >
                    <img
                      src="/website-hosting/icons/icon-connect-white.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                    <span>Connect your domain</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 03 · Provider choice */}
      <section id="provider" className="scroll-mt-24 bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1376px] px-2 py-16 sm:px-12 lg:py-[88px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Provider choice
            </p>
            <h2 className="mt-2.5 font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B2236] sm:text-[42px]">
              Connect with a provider that fits your plans.
            </h2>
          </div>

          <article className="relative mt-7 flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[30px] p-7 sm:p-[30px]">
            <img
              src="/website-hosting/provider-firewood-logs.webp"
              alt="A neat stack of cut firewood logs"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg, rgba(4, 24, 42, 0.94) 35%, rgba(4, 24, 42, 0.35) 100%)",
              }}
            />

            <div className="relative z-10 max-w-[560px]">
              <p className="font-mono text-[12px] tracking-[0.1em] text-[#3FD3C2]">
                ANY COMPATIBLE PROVIDER
              </p>
              <h3 className="mt-2 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[30px]">
                Use your chosen hosting provider
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#DCE6EE]">
                Follow its verified instructions for the hostnames and DNS
                records you need.
              </p>

              <a
                href="#connect"
                className="mt-5 inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[15px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
              >
                View connection steps
              </a>
            </div>
          </article>

          <p className="mt-4 text-[14.5px] text-[#4A5B6B]">
            Choosing a provider here doesn’t create anything, change DNS or take
            payment.
          </p>
        </div>
      </section>
    </>
  );
}
