import Image from "next/image";
import Link from "next/link";
import { ICON, IMG } from "./data";

export default function EcosystemCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B2236] px-4 py-16 sm:px-8 lg:px-[80px] lg:py-[52px]">
      <Image
        src={IMG.ctaBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="pointer-events-none -z-10 object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,34,54,0.92)_0%,rgba(11,34,54,0.6)_100%)]"
      />
      <div className="mx-auto w-full max-w-[1280px] px-2 sm:px-6 lg:px-[56px]">
        <h2 className="font-display text-[36px] leading-[1.1] font-extrabold tracking-[-0.035em] !text-white sm:text-[52px]">
          Your domain comes first
        </h2>
        <p className="mt-[12px] font-sans text-[17px] leading-[1.6] text-[#C3D0DD] sm:text-[19px]">
          Find the right name today. Add email or hosting whenever you’re ready — from Zoiko or
          anyone else.
        </p>
        <div className="mt-[24px] flex flex-wrap items-center gap-[12px]">
          <Link
            href="/domains/search"
            className="inline-flex h-[50px] items-center gap-[8px] rounded-[10px] bg-[#40D4B2] px-[22px] font-sans text-[15px] font-bold text-[#0B2236] transition-colors hover:bg-[#34C4A3]"
          >
            <Image src={ICON.searchDark} alt="" width={16} height={16} aria-hidden />
            Find a domain
          </Link>
          <Link
            href="/help"
            className="inline-flex h-[50px] items-center rounded-[10px] border-[1.5px] border-white/70 px-[22px] font-sans text-[15px] font-bold text-white transition-colors hover:bg-white/10"
          >
            Help Center
          </Link>
        </div>
      </div>
    </section>
  );
}
