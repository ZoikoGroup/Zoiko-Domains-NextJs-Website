import Image from "next/image";
import Link from "next/link";

const STEPS = [
  {
    number: "1",
    title: "Check the price for your extension",
    description: "Transfer, term effect and renewal — above, for your market.",
  },
  {
    number: "2",
    title: "Check your exact domain",
    description:
      "Eligibility gives a current, name-specific quote. Nothing is charged until you accept it.",
  },
  {
    number: "3",
    title: "Keep your services running",
    description: "Note your DNS records and email settings before you move.",
  },
] as const;

export default function BeforeYouTransfer() {
  return (
    <section className="bg-[#F7FAFB] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[88px]">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-[40px] lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
        {/* Left photo card */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-[30px] sm:h-[460px]">
          <Image
            src="/transfer-pricing/before-transfer-train-1ebfb6.webp"
            alt="An empty vintage train carriage with red seats and wood panels"
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            className="object-cover"
          />

          <div className="absolute right-[20px] bottom-[20px] left-[20px] flex items-center gap-[12px] rounded-[18px] bg-white/92 px-[18px] py-[16px] backdrop-blur-[8px]">
            <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-[#0B2236]">
              <Image
                src="/transfer-pricing/icons/icon-auth-code.svg"
                alt=""
                width={20}
                height={20}
              />
            </span>
            <p className="font-sans text-[14.5px] leading-[21.75px] font-bold text-[#0B2236]">
              Your authorization code is entered only in the secure transfer flow
              <br className="hidden sm:inline" /> — never here.
            </p>
          </div>
        </div>

        {/* Right checklist */}
        <div className="flex flex-col">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Before you transfer
          </p>

          <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
            Check eligibility. Review your
            <br className="hidden sm:inline" /> DNS and email.
          </h2>

          <p className="mt-[17px] max-w-[660px] font-sans text-[17px] leading-[28.8px] font-normal text-[#33475A] sm:text-[18px]">
            A registrar transfer is separate from a DNS change. Review your current
            <br className="hidden xl:inline" /> DNS and email settings first — we don’t promise zero
            downtime, and we
            <br className="hidden xl:inline" /> won’t change your nameservers unless you ask.
          </p>

          <ol className="mt-[24px] flex max-w-[660px] flex-col gap-[12px]">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="flex items-start gap-[14px] rounded-[18px] bg-white p-[16px] shadow-[0_0_0_1px_#E2E9EE]"
              >
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[18px] bg-[#E3F4EF] font-mono text-[16px] leading-[24.8px] font-bold text-[#0A6662]">
                  {step.number}
                </span>
                <div className="flex flex-col gap-[1px]">
                  <strong className="font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236]">
                    {step.title}
                  </strong>
                  <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-[22px] flex flex-wrap items-center gap-[12px]">
            <Link
              href="/resources/guides/domain-transfer"
              className="inline-flex items-center justify-center gap-[10px] rounded-[12px] bg-[#0A7C78] px-[20px] py-[11.5px] font-sans text-[16px] leading-[24.8px] font-extrabold text-white transition-colors duration-150 hover:bg-[#086764]"
            >
              <span>Read the transfer guide</span>
              <Image
                src="/transfer-pricing/icons/icon-btn-arrow-white.svg"
                alt=""
                width={18}
                height={18}
              />
            </Link>
            <Link
              href="/help/categories/transfers"
              className="inline-flex items-center justify-center rounded-[12px] border border-[#C9D5DE] bg-white px-[20px] py-[10.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0B2236] transition-colors duration-150 hover:bg-[#F2F6F8]"
            >
              Transfer FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
