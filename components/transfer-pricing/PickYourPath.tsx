import Image from "next/image";
import Link from "next/link";
import { PATH_CARDS } from "./data";

export default function PickYourPath() {
  return (
    <section className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[28px] px-2 pt-16 pb-16 sm:px-6 lg:px-[48px] lg:pt-[87px] lg:pb-[88px]">
        <div className="max-w-[720px]">
          <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
            Where are you in the move?
          </p>
          <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
            Pick the path that fits you.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {PATH_CARDS.map((card) => (
            <Link
              key={card.badge}
              href={card.href}
              className="group relative flex h-[444px] flex-col justify-end overflow-hidden rounded-[26px] p-[22px]"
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
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,42,0)_30%,rgba(4,24,42,0.94)_100%)]"
              />

              <div className="relative z-10 flex flex-col">
                <span className="inline-flex w-fit rounded-full bg-[#3FD3C2] px-[10px] py-[4px] font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.1em] text-[#0B2236] uppercase">
                  {card.badge}
                </span>

                <strong className="pt-[12px] font-display text-[23px] leading-[27.6px] font-bold tracking-[-0.02em] whitespace-pre-line text-white">
                  {card.title}
                </strong>

                <p className="pt-[5.3px] font-sans text-[14.5px] leading-[21.75px] font-normal text-[#D9E2E8]">
                  {card.descriptionLines.map((line, idx) => (
                    <span key={line}>
                      {line}
                      {idx < card.descriptionLines.length - 1 && (
                        <>
                          <br className="hidden min-[1400px]:inline" />{" "}
                        </>
                      )}
                    </span>
                  ))}
                </p>

                <div className="flex items-center gap-[8px] pt-[14px]">
                  <span className="font-sans text-[16px] leading-[24.8px] font-bold text-[#3FD3C2]">
                    {card.ctaLabel}
                  </span>
                  <Image
                    src="/transfer-pricing/icons/icon-path-arrow-turquoise.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
