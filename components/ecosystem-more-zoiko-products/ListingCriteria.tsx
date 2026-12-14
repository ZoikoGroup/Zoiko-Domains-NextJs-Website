import Image from "next/image";
import { ICON, LISTING_CHECKS } from "./data";

export default function ListingCriteria() {
  return (
    <section
      aria-labelledby="listing-criteria-title"
      className="bg-[#F3F6F8] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[56px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-2 sm:px-6 lg:grid-cols-[minmax(0,1fr)_580px] lg:gap-[64px] lg:px-[56px]">
        <div className="flex flex-col">
          <p className="font-mono text-[12px] font-semibold tracking-[0.2em] text-[#3D4B5C] uppercase">
            How products get listed
          </p>
          <h2
            id="listing-criteria-title"
            className="mt-[10px] font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#0B2236] sm:text-[40px]"
          >
            If it’s here, it’s been checked
          </h2>
          <p className="mt-[12px] max-w-[500px] font-sans text-[16px] leading-[1.6] text-[#475668]">
            This list includes approved products relevant to your domain. It isn’t a complete Zoiko
            catalogue, and new products appear only after every check below is confirmed.
          </p>
          <p className="mt-[18px] flex items-center gap-[10px] font-sans text-[14.5px] text-[#3D4B5C]">
            <Image src={ICON.xRed} alt="" width={14} height={14} aria-hidden />
            No placeholder cards, “coming soon” buttons or bundles.
          </p>
        </div>

        <div className="rounded-[22px] border border-[#E3EAE7] bg-white p-[28px] shadow-[0_18px_40px_rgba(11,34,54,0.06)]">
          <ol className="flex flex-col gap-[12px]">
            {LISTING_CHECKS.map((check, i) => (
              <li
                key={check.title}
                className="flex items-center gap-[14px] rounded-[14px] border border-[#E3EAE7] px-[16px] py-[16px]"
              >
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#0B2236] font-mono text-[12px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="font-sans text-[15.5px] font-bold text-[#0B2236]">
                    {check.title}
                  </span>
                  <span className="font-sans text-[13px] text-[#5A6878]">{check.description}</span>
                </span>
                <Image src={ICON.checkTeal} alt="Confirmed" width={18} height={18} />
              </li>
            ))}
          </ol>
          <p className="mt-[16px] flex items-center gap-[12px] rounded-[12px] bg-[#0B2236] px-[18px] py-[16px] font-sans text-[15px] font-bold text-white">
            <Image src={ICON.layersMint} alt="" width={18} height={18} aria-hidden />
            Then it appears in this list
          </p>
        </div>
      </div>
    </section>
  );
}
