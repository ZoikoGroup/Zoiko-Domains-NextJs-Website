import Image from "next/image";
import Link from "next/link";
import ManageSecurityButton from "./ManageSecurityButton";
import { SECURITY_CONTROLS } from "./data";

export default function SecurityControls() {
  return (
    <section id="controls" className="bg-[#F7FAFB] px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col gap-[30px] px-2 py-16 sm:px-6 lg:px-[48px] lg:py-[88px]">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-[18px]">
          <div className="max-w-[760px]">
            <p className="font-mono text-[13px] leading-[20.15px] font-semibold tracking-[0.14em] text-[#0A7C78] uppercase">
              Controls
            </p>
            <h2 className="mt-[10px] font-display text-[32px] leading-[45.36px] font-extrabold tracking-[-0.02em] text-[#0B2236] sm:text-[42px]">
              The controls that protect your
              <br className="hidden sm:inline" /> domain.
            </h2>
            <p className="mt-[10px] font-sans text-[17px] leading-[27.2px] font-normal text-[#33475A]">
              Six safeguards, each with a clear job and a clear limit.
            </p>
          </div>

          <p className="font-sans text-[15px] leading-[23.25px] font-normal text-[#4A5B6B] lg:pr-[14px]">
            Availability depends on your extension and
            <br className="hidden sm:inline" /> configuration. Each control does one job — none
            <br className="hidden sm:inline" /> of them guarantees protection on its own.
          </p>
        </div>

        {/* 6 Control Cards */}
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_CONTROLS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_18px_44px_0_rgba(11,34,54,0.06),0_0_0_1px_#E2E9EE]"
            >
              <figure className="relative h-[190px] w-full shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>

              <div className="relative flex flex-1 flex-col px-[22px] pt-[12px] pb-[20px]">
                {/* Overlapping dark icon badge */}
                <span className="-mt-[36px] mb-[10px] grid h-[48px] w-[48px] place-items-center rounded-[14px] bg-[#0B2236] shadow-[0_10px_24px_0_rgba(4,24,42,0.3)]">
                  <Image src={item.icon} alt="" width={22} height={22} />
                </span>

                <h3 className="font-display text-[22px] leading-[34.1px] font-extrabold tracking-[-0.02em] text-[#0B2236]">
                  {item.title}
                </h3>

                <p className="mt-[4px] font-sans text-[16px] leading-[25.6px] font-normal text-[#33475A]">
                  {item.description.split("\n").map((line, i, arr) => (
                    <span key={line}>
                      {line}
                      {i < arr.length - 1 && (
                        <>
                          <br className="hidden min-[1400px]:inline" />{" "}
                        </>
                      )}
                    </span>
                  ))}
                </p>

                <div className="mt-[12px] rounded-[12px] bg-[#F2F6F8] px-[12px] py-[10px]">
                  <p className="font-sans text-[14.5px] leading-[21.75px] font-normal text-[#33475A]">
                    <strong className="font-bold text-[#0B2236]">Limit:</strong>{" "}
                    {item.limit.split("\n").map((line, i, arr) => (
                      <span key={line}>
                        {line}
                        {i < arr.length - 1 && (
                          <>
                            <br className="hidden min-[1400px]:inline" />{" "}
                          </>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-[18px] gap-y-[4px] pt-[14px]">
                  {item.links.map((link) =>
                    link.isDialog ? (
                      <ManageSecurityButton key={link.label} variant="inline-link" />
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="inline-flex items-center gap-[8px] py-[9.5px] font-sans text-[16px] leading-[24.8px] font-bold text-[#0A6662] underline underline-offset-4 transition-colors hover:text-[#0A7C78]"
                      >
                        <span>{link.label}</span>
                        <Image
                          src="/domain-security/icons/icon-arrow-green.svg"
                          alt=""
                          width={18}
                          height={18}
                        />
                      </Link>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
