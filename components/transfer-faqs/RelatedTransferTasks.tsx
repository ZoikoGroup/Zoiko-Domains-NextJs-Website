import Image from "next/image";
import Link from "next/link";
import { RELATED_TRANSFER_TASKS } from "./data";

export default function RelatedTransferTasks() {
  return (
    <section className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-[16px]">
          <div>
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Related transfer tasks
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              Ready for the next step?
            </h2>
          </div>

          <p className="max-w-[420px] font-sans text-[16px] leading-[24.8px] font-normal text-[#4A5B6B]">
            Each link opens its own page. Nothing is added to your
            <br className="hidden sm:inline" /> cart, and starting a check doesn’t commit you to a
            <br className="hidden sm:inline" /> transfer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_TRANSFER_TASKS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex h-[364px] flex-col justify-end overflow-hidden rounded-[24px] p-[22px]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0.1)_0%,rgba(4,24,42,0.92)_100%)]"
              />

              <div className="relative z-10 flex flex-col">
                {card.badge && (
                  <span className="inline-flex w-fit rounded-full bg-[#3FD3C2] px-[10px] py-[4px] font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                    {card.badge}
                  </span>
                )}

                <div className="flex items-center gap-[10px] pt-[10px]">
                  <span className="font-display text-[22px] leading-[34.1px] font-bold tracking-[-0.02em] text-white">
                    {card.title}
                  </span>
                  <Image
                    src="/transfer-faqs/icons/icon-card-arrow.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </div>

                <p className="font-sans text-[14.5px] leading-[21.75px] font-normal text-[#D9E2E8]">
                  {card.descriptionLine1}
                  <br className="hidden min-[1400px]:inline" /> {card.descriptionLine2}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
