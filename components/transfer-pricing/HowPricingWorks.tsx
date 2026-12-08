import Image from "next/image";

export default function HowPricingWorks() {
  return (
    <section className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-[16px]">
          <div className="max-w-[680px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              How transfer pricing works
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Every price is three separate
              <br className="hidden sm:inline" /> facts.
            </h2>
          </div>

          <p className="max-w-[440px] font-sans text-[16px] leading-[24.8px] font-normal text-[#4A5B6B]">
            The cost and effect on your registration term depend on
            <br className="hidden min-[1400px]:inline" /> the extension, market and applicable
            rules. Review
            <br className="hidden min-[1400px]:inline" /> current fees and renewal terms before you
            pay.
          </p>
        </div>

        <div className="flex flex-col gap-[16px]">
          {/* Top row: 524 / 308 / 416 */}
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[524fr_308fr_416fr]">
            {/* 01 · TRANSFER PRICE */}
            <figure className="relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[28px]">
              <Image
                src="/transfer-pricing/fact-transfer-price-6545fa.webp"
                alt="A classic ocean liner moored at a harbour pier"
                fill
                sizes="(min-width: 1024px) 41vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.15)_0%,rgba(4,24,42,0.55)_40%,rgba(4,24,42,0.95)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col p-[24px] pt-[23px]">
                <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.12em] text-[#3FD3C2]">
                  01 · TRANSFER PRICE
                </span>
                <strong className="mt-[8px] font-display text-[24px] leading-[27.6px] font-bold tracking-[-0.02em] text-white">
                  What it costs to move
                </strong>
                <p className="mt-[9px] font-sans text-[15px] leading-[23.25px] font-normal text-[#D9E2E8]">
                  A one-time amount for the transfer operation, with its fee and tax
                  <br className="hidden min-[1400px]:inline" /> basis beside it. Never a
                  registration price in disguise.
                </p>
              </figcaption>
            </figure>

            {/* 02 · TERM EFFECT */}
            <figure className="relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[28px]">
              <Image
                src="/transfer-pricing/fact-term-effect-615f64.webp"
                alt="Aerial view of green islands and fjords under a cloudy sky"
                fill
                sizes="(min-width: 1024px) 24vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.15)_0%,rgba(4,24,42,0.55)_40%,rgba(4,24,42,0.95)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col p-[24px] pt-[23px]">
                <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.12em] text-[#3FD3C2]">
                  02 · TERM EFFECT
                </span>
                <strong className="mt-[8px] font-display text-[24px] leading-[27.6px] font-bold tracking-[-0.02em] text-white">
                  What happens to your
                  <br className="hidden min-[1400px]:inline" /> term
                </strong>
                <p className="mt-[9px] font-sans text-[15px] leading-[23.25px] font-normal text-[#D9E2E8]">
                  Many generic extensions add a year,
                  <br className="hidden min-[1400px]:inline" /> up to a 10-year maximum. Others
                  <br className="hidden min-[1400px]:inline" /> keep your expiry date. We show the
                  <br className="hidden min-[1400px]:inline" /> verified rule or say it’s unknown.
                </p>
              </figcaption>
            </figure>

            {/* TAX AND FEES */}
            <div className="flex min-h-[300px] flex-col justify-between rounded-[28px] bg-[linear-gradient(157deg,#0A7C78_0%,#0B2236_77%)] px-[26px] pt-[25px] pb-[26px]">
              <p className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.12em] text-[#3FD3C2]">
                TAX AND FEES
              </p>

              <ul className="my-4 flex flex-col gap-[12px]">
                <li className="font-sans text-[15px] leading-[23.25px] text-white">
                  <strong className="font-bold">Included</strong> — shown beside the amount when
                  tax is
                  <br className="hidden min-[1400px]:inline" /> in the price
                </li>
                <li className="font-sans text-[15px] leading-[23.25px] text-white">
                  <strong className="font-bold">Excluded</strong> — labeled as a subtotal, never a
                  total
                </li>
                <li className="font-sans text-[15px] leading-[23.25px] text-white">
                  <strong className="font-bold">Unknown</strong> — no firm price until every
                  mandatory
                  <br className="hidden min-[1400px]:inline" /> fee is confirmed
                </li>
              </ul>

              <p className="font-sans text-[13px] leading-[20.15px] font-normal text-[#BFEDE6]">
                An unknown fee is never shown as zero.
              </p>
            </div>
          </div>

          {/* Bottom row: 740 / 524 */}
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[740fr_524fr]">
            {/* 03 · RENEWAL PRICE */}
            <figure className="relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[28px]">
              <Image
                src="/transfer-pricing/fact-renewal-price-52805b.webp"
                alt="Rows of green vineyards with a single tree on a hillside"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.15)_0%,rgba(4,24,42,0.55)_40%,rgba(4,24,42,0.95)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col p-[24px] pt-[23px]">
                <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.12em] text-[#3FD3C2]">
                  03 · RENEWAL PRICE
                </span>
                <strong className="mt-[8px] font-display text-[24px] leading-[27.6px] font-bold tracking-[-0.02em] text-white">
                  What you’ll pay to keep it
                </strong>
                <p className="mt-[9px] max-w-[560px] font-sans text-[15px] leading-[23.25px] font-normal text-[#D9E2E8]">
                  Renewal is a separate price and period, shown at the same size as the transfer
                  <br className="hidden min-[1400px]:inline" /> price. It’s the current basis, not
                  a fixed future promise.
                </p>
              </figcaption>
            </figure>

            {/* SPECIAL NAMES */}
            <figure className="relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[28px]">
              <Image
                src="/transfer-pricing/fact-special-names-8f8120.webp"
                alt="Colourful houses stacked on a cliff above a turquoise cove"
                fill
                sizes="(min-width: 1024px) 41vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.15)_0%,rgba(4,24,42,0.55)_40%,rgba(4,24,42,0.95)_100%)]"
              />
              <figcaption className="relative z-10 flex flex-col p-[24px] pt-[23px]">
                <span className="font-mono text-[13px] leading-[20.15px] font-bold tracking-[0.12em] text-[#3FD3C2]">
                  SPECIAL NAMES
                </span>
                <strong className="mt-[8px] font-display text-[24px] leading-[27.6px] font-bold tracking-[-0.02em] text-white">
                  Some names are priced differently
                </strong>
                <p className="mt-[9px] font-sans text-[15px] leading-[23.25px] font-normal text-[#D9E2E8]">
                  Some names may have different transfer and renewal prices.
                  <br className="hidden min-[1400px]:inline" /> Check your domain for a quote — we
                  don’t apply a standard price
                  <br className="hidden min-[1400px]:inline" /> to them.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
