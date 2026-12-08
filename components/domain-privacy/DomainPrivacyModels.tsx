import Image from "next/image";
import { AT_A_GLANCE_ROWS, PRIVACY_MODEL_CARDS } from "./data";

export default function DomainPrivacyModels() {
  return (
    <section id="three-models" className="bg-white px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-[18px]">
          <div className="flex max-w-[760px] flex-col">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Three models
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px] lg:leading-[45.36px]">
              Redaction, privacy and proxy are not
              <br className="hidden min-[1400px]:inline" /> the same.
            </h2>
          </div>

          <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B] lg:pr-[31.87px]">
            They sound alike, but they work differently. You
            <br className="hidden lg:inline" /> never have to pay for redaction
            that rules already
            <br className="hidden lg:inline" /> require.
          </p>
        </div>

        {/* 3 Model Photo Cards */}
        <ul className="grid grid-cols-1 gap-[20px] lg:grid-cols-3">
          {PRIVACY_MODEL_CARDS.map((card) => (
            <li key={card.id} className="flex">
              <article className="relative isolate flex min-h-[440px] w-full flex-col justify-end overflow-hidden rounded-[28px] bg-[#04182A] p-[24px] lg:h-[488px]">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 413px, 100vw"
                  className="-z-20 object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,42,0.05)_15%,rgba(4,24,42,0.93)_62%)]"
                />

                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] border border-[rgba(63,211,194,0.4)] bg-[rgba(63,211,194,0.18)]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="shrink-0"
                  />
                </div>

                <span
                  className={`mt-[10px] inline-flex self-start rounded-full px-[10px] py-[4px] font-mono text-[11.5px] leading-[17.83px] font-bold tracking-[0.1em] uppercase ${card.badgeBg}`}
                >
                  {card.badge}
                </span>

                <h3 className="mt-[10px] font-display text-[24px] leading-[37.2px] font-extrabold tracking-[-0.02em] !text-white">
                  {card.title}
                </h3>

                <p className="mt-[10px] font-sans text-[16px] leading-[25.6px] font-normal text-[#DCE6EE]">
                  {card.description.split("\n").map((line, idx, arr) => (
                    <span key={line}>
                      {line}
                      {idx < arr.length - 1 && (
                        <>
                          <br className="hidden min-[1400px]:inline" />{" "}
                        </>
                      )}
                    </span>
                  ))}
                </p>

                <p className="mt-[10px] font-sans text-[14px] leading-[21.7px] font-semibold text-[#BFEDE6]">
                  {card.footer}
                </p>
              </article>
            </li>
          ))}
        </ul>

        {/* At a glance Table */}
        <div className="flex flex-col gap-[12px]">
          <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
            At a glance
          </h3>

          <div className="overflow-x-auto rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(226,233,238,1)]">
            <table className="w-full min-w-[780px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[22%]" />
                <col className="w-[26.86%]" />
                <col className="w-[29.65%]" />
                <col className="w-[21.49%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#0B2236] text-white">
                  <th
                    scope="col"
                    className="h-[51px] px-[18px] py-[15px] font-sans text-[14px] leading-[21px] font-bold"
                  >
                    <span className="sr-only">Attribute</span>
                  </th>
                  <th
                    scope="col"
                    className="px-[18px] py-[15px] font-sans text-[14px] leading-[21px] font-bold text-white"
                  >
                    Policy-based redaction
                  </th>
                  <th
                    scope="col"
                    className="px-[18px] py-[15px] font-sans text-[14px] leading-[21px] font-bold text-white"
                  >
                    Optional privacy service
                  </th>
                  <th
                    scope="col"
                    className="px-[18px] py-[15px] font-sans text-[14px] leading-[21px] font-bold text-white"
                  >
                    Proxy registration
                  </th>
                </tr>
              </thead>
              <tbody>
                {AT_A_GLANCE_ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-[#EEF2F5]">
                    <th
                      scope="row"
                      className="px-[18px] pt-[15px] pb-[18.5px] align-top font-sans text-[13px] leading-[19.5px] font-bold tracking-[0.06em] text-[#4A5B6B] uppercase"
                    >
                      {row.label}
                    </th>
                    <td className="px-[18px] pt-[16px] pb-[15px] align-top font-sans text-[15px] leading-[22.5px] font-normal text-[#0B2236]">
                      {row.redaction}
                    </td>
                    <td className="px-[18px] pt-[16px] pb-[15px] align-top font-sans text-[15px] leading-[22.5px] font-normal text-[#0B2236]">
                      {row.optionalPrivacy}
                    </td>
                    <td className="px-[18px] pt-[16px] pb-[15px] align-top font-sans text-[15px] leading-[22.5px] font-normal text-[#0B2236]">
                      {row.proxy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
