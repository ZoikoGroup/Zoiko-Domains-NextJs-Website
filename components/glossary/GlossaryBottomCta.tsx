import Link from "next/link";

export default function GlossaryBottomCta() {
  return (
    <section className="bg-[#E6EEF4] px-4 pb-16 pt-4 sm:px-8 sm:pb-[88px]">
      <div className="mx-auto max-w-[1376px] space-y-6 px-2 sm:px-12">
        {/* Keep learning Owl Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-[#DCE6EE] bg-white shadow-[0_14px_36px_rgba(11,34,54,0.05)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="min-h-[260px] bg-[#0B2236]">
            <img
              src="/glossary/learning-owl-forest.webp"
              alt="An owl watching quietly from a dark forest"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#0A7C78]">
              Keep learning
            </p>
            <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0B2236] sm:text-[38px]">
              Still have questions?
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.6] text-[#33475A]">
              Read domain guides or get help with your domain.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/resources/guides"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#0A7C78] px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[#0A6662]"
              >
                Read domain guides
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-5 py-3 text-[15px] font-bold text-[#0B2236] transition hover:bg-[#F7FAFB]"
              >
                Get help
              </Link>
            </div>

            <p className="mt-5 text-[14.5px] text-[#4A5B6B]">
              Common questions are answered in{" "}
              <Link
                href="/help/categories/transfers"
                className="font-bold text-[#0A6662] underline underline-offset-4 transition hover:text-[#0B2236]"
              >
                Domain FAQs
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Bottom Dark CTA Banner */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#04182A] px-7 py-12 sm:px-[56px] sm:py-[60px]">
          <img
            src="/glossary/cta-glossary-bg.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(110deg, rgba(4, 24, 42, 0.96) 38%, rgba(4, 24, 42, 0.4) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-7">
            <div className="max-w-[540px]">
              <h2 className="font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.02em] text-white sm:text-[42px]">
                Ready to find a domain?
              </h2>
              <p className="mt-2.5 text-[16.5px] leading-[1.6] text-[#E2E9EE]">
                Check availability or compare current prices.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/domains/search"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#3FD3C2] px-6 py-3.5 text-[15.5px] font-extrabold text-[#0B2236] transition hover:bg-[#5BE0D1]"
              >
                Check availability
              </Link>
              <Link
                href="/domains/pricing"
                className="inline-flex items-center justify-center rounded-[12px] border border-white/45 px-5 py-3 text-[15.5px] font-bold text-white transition hover:bg-white/10"
              >
                Compare prices
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
