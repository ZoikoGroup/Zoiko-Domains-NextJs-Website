import { DNS_AUTHORITY_CARDS, FOUR_STEPS } from "./data";

export default function DnsWorkflowAndAuthority() {
  return (
    <>
      {/* How It Works in 4 Steps */}
      <section className="bg-white px-4 py-20 sm:px-8 lg:py-[88px]">
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[30px] p-8 sm:min-h-[364px]">
            <img
              src="/dns-management/card-steps-skybridge.webp"
              alt="A bright glass skybridge stretching into the distance"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(122deg, rgba(4, 24, 42, 0.9) 19%, rgba(4, 24, 42, 0.2) 100%)",
              }}
            />
            <div className="relative z-10 max-w-[640px]">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3FD3C2]">
                How it works
              </p>
              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white sm:text-[44px]">
                Manage DNS in four steps.
              </h2>
            </div>
          </div>

          <ol className="mt-[22px] grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-[22px] border border-[#E2E9EE] bg-white p-[22px]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2236] font-mono text-[16px] font-bold text-[#3FD3C2]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-[19px] font-bold leading-[1.4] tracking-[-0.02em] text-[#0B2236]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.55] text-[#33475A]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-[14.5px] text-[#4A5B6B]">
            Available record types depend on your domain and DNS provider.
            Unsupported changes aren’t offered.
          </p>
        </div>
      </section>

      {/* DNS Authority Section */}
      <section
        id="dns-authority"
        className="bg-[#F7FAFB] px-4 py-20 sm:px-8 lg:py-[88px]"
      >
        <div className="mx-auto max-w-[1376px] px-2 sm:px-12">
          <div className="max-w-[760px] space-y-2.5">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0A7C78]">
              DNS authority
            </p>
            <h2 className="text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Know who manages your DNS before you change it.
            </h2>
            <p className="text-[17px] leading-[1.55] text-[#33475A]">
              Registering a domain and hosting its DNS are separate. Records
              only take effect at the provider your nameservers point to — so we
              check that first.
            </p>
          </div>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {DNS_AUTHORITY_CARDS.map((card) => (
              <li
                key={card.title}
                className="overflow-hidden rounded-[24px] border border-[#E2E9EE] bg-white p-[18px] pb-6"
              >
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.imageAlt ?? ""}
                    className="h-[150px] w-full rounded-[18px] object-cover"
                  />
                ) : (
                  <div
                    className="flex h-[150px] w-full items-center justify-center rounded-[18px]"
                    style={{
                      background:
                        "linear-gradient(158deg, rgba(11, 34, 54, 1) 0%, rgba(10, 124, 120, 1) 100%)",
                    }}
                  >
                    <img
                      src={card.gradientIcon}
                      alt=""
                      className="h-14 w-14"
                    />
                  </div>
                )}

                <span
                  className={`mt-4 inline-block rounded-full px-3 py-1 text-[13px] font-extrabold ${card.badgeClasses}`}
                >
                  {card.badge}
                </span>

                <h3 className="mt-3 text-[19px] font-bold leading-[1.4] tracking-[-0.02em] text-[#0B2236]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[#33475A]">
                  {card.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
