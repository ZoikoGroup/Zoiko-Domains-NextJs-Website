import { Fragment } from "react";
import Link from "next/link";
import { HOW_IT_WORKS_CARDS, SETUP_STEPS, STARTING_POINTS } from "./data";

export default function BusinessEmailSetupAndProviders() {
  return (
    <>
      {/* 01: How it works */}
      <section id="how-it-works" className="bg-white px-4 py-16 sm:px-8 lg:py-[70px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[760px]">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
                How it works
              </p>
              <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
                A domain and an email service work
                <br className="hidden sm:inline" /> together.
              </h2>
            </div>

            <Link
              href="/dns-management"
              className="inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#0A6662] underline hover:text-[#0A7C78]"
            >
              <span>Learn about DNS</span>
              <img
                src="/business-email/icons/icon-arrow-right-teal.svg"
                alt=""
                className="h-[18px] w-[18px]"
              />
            </Link>
          </div>

          <ol className="mt-7 grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            {HOW_IT_WORKS_CARDS.map((card, idx) => (
              <Fragment key={card.num}>
                <li className="overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_#E2E9EE]">
                  <div className="relative h-[200px]">
                    <img
                      src={card.photo}
                      alt={card.photoAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/94 px-2.5 py-1 font-mono text-[12px] font-bold text-[#0B2236]">
                      {card.num}
                    </span>
                  </div>
                  <div className="p-[22px]">
                    <img
                      src={card.icon}
                      alt=""
                      className="h-6 w-6"
                    />
                    <h3 className="mt-2.5 text-[22px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-[#33475A]">
                      {card.description}
                    </p>
                  </div>
                </li>

                {idx < HOW_IT_WORKS_CARDS.length - 1 && (
                  <li aria-hidden="true" className="hidden justify-center lg:flex">
                    <img
                      src="/business-email/icons/icon-step-arrow.svg"
                      alt=""
                      className="h-[26px] w-[26px]"
                    />
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </div>
      </section>

      {/* 02: Your starting point */}
      <section id="start" className="bg-[#E6EEF4] px-4 py-16 sm:px-8 lg:py-[70px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Your starting point
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Choose your starting point.
            </h2>
          </div>

          <ul className="mt-6 grid gap-4 lg:grid-cols-3">
            {STARTING_POINTS.map((card) => (
              <li key={card.title}>
                <Link
                  href={card.href}
                  className="group flex h-full overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_#E2E9EE] transition hover:shadow-[0_12px_30px_rgba(11,34,54,0.08)]"
                >
                  <div className="relative w-[110px] shrink-0">
                    <img
                      src={card.photo}
                      alt={card.photoAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#33475A]">
                        {card.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14.5px] font-extrabold text-[#0A6662]">
                      <span>{card.ctaLabel}</span>
                      <img
                        src="/business-email/icons/icon-arrow-right-teal.svg"
                        alt=""
                        className="h-[18px] w-[18px] transition group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03: Connect your domain to email in four steps */}
      <section id="setup" className="bg-white px-4 py-16 sm:px-8 lg:py-[70px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-20">
          <div className="overflow-hidden rounded-[32px] bg-[#0B2236] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Left Photo Column */}
            <div className="relative min-h-[280px] lg:min-h-[698px]">
              <img
                src="/business-email/setup-birds-post.webp"
                alt="Two small birds facing each other on a wooden post"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Timeline Column */}
            <div className="flex flex-col justify-between p-7 sm:p-12">
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                  Setup
                </p>
                <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[42px]">
                  Connect your domain to email in four steps.
                </h2>

                <ol className="mt-8">
                  {SETUP_STEPS.map((step, idx) => {
                    const isLast = idx === SETUP_STEPS.length - 1;
                    return (
                      <li
                        key={step.num}
                        className={`relative pl-[62px] ${isLast ? "pb-2" : "pb-[26px]"}`}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-[21px] top-[46px] w-[2px] bg-[#3FD3C2]/35"
                          />
                        )}
                        <span className="absolute left-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#3FD3C2] font-mono text-[16px] font-bold text-[#0B2236]">
                          {step.num}
                        </span>
                        <h3 className="text-[21px] font-extrabold leading-[1.45] tracking-[-0.02em] text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[15px] leading-[1.55] text-[#DCE6EE]">
                          {step.description}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="mt-6 text-[14px] text-[#B9C7D2]">
                A guide only — completing a step isn’t tracked or confirmed here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04: Choose the email service that fits */}
      <section id="choose" className="bg-[#E6EEF4] px-4 py-16 sm:px-8 lg:py-[70px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              Choose a provider
            </p>
            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Choose the email service that fits.
            </h2>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {/* Zoiko Mail Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-[30px] lg:min-h-[481px]">
              <img
                src="/business-email/provider-zoiko-bubbles.webp"
                alt="Soap bubbles floating over green leaves"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 20%, rgba(4, 24, 42, 0.92) 68%)",
                }}
              />
              <div className="relative z-10 flex flex-col items-start gap-3">
                <span className="rounded-full bg-[#FFF1DC] px-2.5 py-1 font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#7A4A00]">
                  Optional service
                </span>
                <h3 className="text-[28px] font-extrabold tracking-[-0.02em] text-white">
                  Zoiko Mail
                </h3>
                <p className="text-[15.5px] leading-[1.55] text-[#DCE6EE]">
                  Explore professional email from Zoiko Mail where available.
                  Separate pricing and terms.
                </p>
                <Link
                  href="/websites-email-dashboard"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[12px] bg-[#3FD3C2] px-5 py-3 text-[16px] font-extrabold text-[#0B2236] transition hover:brightness-105"
                >
                  <span>Explore Zoiko Mail</span>
                  <img
                    src="/business-email/icons/icon-arrow-right-dark.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </Link>
              </div>
            </article>

            {/* Other Providers Card */}
            <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[30px] p-[30px] lg:min-h-[481px]">
              <img
                src="/business-email/provider-other-kingfisher.webp"
                alt="A kingfisher perched on a branch against a dark background"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 24, 42, 0.05) 20%, rgba(4, 24, 42, 0.92) 68%)",
                }}
              />
              <div className="relative z-10 flex flex-col items-start gap-3">
                <h3 className="text-[28px] font-extrabold tracking-[-0.02em] text-white">
                  Other providers
                </h3>
                <p className="text-[15.5px] leading-[1.55] text-[#DCE6EE]">
                  Use compatible services, subject to their setup requirements.
                  Follow your provider’s DNS instructions.
                </p>
                <Link
                  href="/dns-management"
                  className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-2.5 text-[16px] font-bold text-white transition hover:bg-white/10"
                >
                  DNS guidance
                </Link>
              </div>
            </article>
          </div>

          <p className="mt-5 text-[15px] text-[#4A5B6B]">
            No email service is added to your domain automatically, and you can
            register a domain on its own.
          </p>
        </div>
      </section>
    </>
  );
}
