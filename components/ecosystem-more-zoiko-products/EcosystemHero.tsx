import Image from "next/image";
import Link from "next/link";
import { HERO_SERVICES, ICON, IMG } from "./data";

const MONO_LABEL = "font-mono text-[10px] font-semibold tracking-[0.14em] uppercase";

export default function EcosystemHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#EEF5F3] px-4 sm:px-8 lg:px-[80px]">
      <Image
        src={IMG.heroBg}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden
        className="pointer-events-none -z-10 object-cover"
      />

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-2 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-[56px] lg:px-[56px] lg:py-[48px]">
        {/* Copy */}
        <div className="flex flex-col">
          <div className="flex items-center gap-[12px]">
            <span className="font-mono text-[12px] font-semibold tracking-[0.18em] text-[#12806E] uppercase">
              More Zoiko products
            </span>
            <span className="h-px w-[96px] bg-[#12806E]/50" />
          </div>

          <h1 className="mt-[18px] font-display text-[34px] leading-[1.05] font-extrabold tracking-[-0.035em] text-[#0B2236] min-[400px]:text-[40px] sm:text-[56px] lg:text-[48px] xl:text-[58px]">
            <span className="block whitespace-nowrap">One domain.</span>
            <span className="block whitespace-nowrap text-[#158A6C]">More possibilities.</span>
          </h1>

          <p className="mt-[20px] max-w-[500px] font-sans text-[17px] leading-[1.6] text-[#3D4B5C]">
            Discover how domain names, professional email and hosting can work together — on your
            terms.
          </p>

          <div className="mt-[24px] flex flex-wrap items-center gap-[12px]">
            <Link
              href="/domains/search"
              className="inline-flex h-[50px] items-center gap-[8px] rounded-[10px] bg-[#12806E] px-[22px] font-sans text-[15px] font-bold text-white transition-colors hover:bg-[#0F6B5C]"
            >
              <Image src={ICON.searchWhite} alt="" width={16} height={16} aria-hidden />
              Find a domain
            </Link>
            <Link
              href="https://app.zoikodomains.com/login"
              className="inline-flex h-[50px] items-center rounded-[10px] border-[1.5px] border-[#12806E] bg-white/70 px-[22px] font-sans text-[15px] font-bold text-[#12806E] transition-colors hover:bg-white"
            >
              My Domains
            </Link>
          </div>

          <p className="mt-[18px] flex items-center gap-[8px] font-sans text-[13.5px] text-[#475668]">
            <Image src={ICON.infoAmber} alt="" width={16} height={16} aria-hidden />
            Each service is optional. Review its own availability, pricing and terms.
          </p>

          <ul className="mt-[24px] grid max-w-[540px] grid-cols-3 gap-[10px]">
            {HERO_SERVICES.map((s) => (
              <li
                key={s.number}
                className="flex flex-col gap-[4px] rounded-[12px] border border-[#DCE6E2] bg-white px-[14px] py-[14px] shadow-[0_4px_14px_rgba(11,34,54,0.04)]"
              >
                <span className="font-mono text-[11px] text-[#5A6878]">{s.number}</span>
                <span className="font-sans text-[15px] font-bold text-[#0B2236]">{s.name}</span>
                <span
                  className={`font-sans text-[12.5px] font-semibold ${
                    s.isCurrent ? "text-[#12806E]" : "text-[#B7791F]"
                  }`}
                >
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div
          role="img"
          aria-label="Example: your domain, yourname.com, is managed on Zoiko Domains. Zoiko Mail and Zoiko Cloud are optional services you can add yourself."
          className="relative mx-auto hidden aspect-[520/540] w-full max-w-[520px] md:block"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-[#0B2236] shadow-[0_30px_60px_rgba(11,34,54,0.25)]">
            <Image
              src={IMG.heroPhoto}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,34,54,0)_55%,rgba(11,34,54,0.85)_100%)]" />
            <div
              className={`absolute right-[22px] bottom-[18px] left-[22px] flex justify-between text-white/85 ${MONO_LABEL}`}
            >
              <span>No bundles · No shared checkout</span>
              <span>Added by you</span>
            </div>
          </div>

          {/* Connectors */}
          <svg
            viewBox="0 0 520 540"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            <path d="M170 250 C 215 250, 215 95, 262 95" stroke="#40D4B2" strokeWidth="2" fill="none" />
            <path
              d="M170 262 C 215 262, 215 265, 262 265"
              stroke="#E8B54A"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              fill="none"
            />
            <path
              d="M170 274 C 215 274, 215 400, 262 400"
              stroke="#E8B54A"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              fill="none"
            />
          </svg>

          {/* Domain badge */}
          <div className="absolute top-[40%] left-[-7.5%] w-[40%] rounded-[14px] border border-white/10 bg-[#0B2236] px-[16px] py-[16px] shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <p className="font-display text-[clamp(16px,1.6vw,22px)] font-extrabold text-white">
              yourname.com
            </p>
            <span className="mt-[4px] block h-[3px] w-[70%] rounded bg-[#E8B54A]" />
            <p className={`mt-[8px] text-[#AFC1D3] ${MONO_LABEL}`}>Your domain · Example</p>
          </div>

          {/* Service cards */}
          <ServiceTag
            top="10%"
            icon={ICON.globeTeal}
            name="Zoiko Domains"
            status="You are here"
            current
          />
          <ServiceTag top="41.5%" icon={ICON.mailAmber} name="Zoiko Mail" status="Optional" />
          <ServiceTag top="67%" icon={ICON.cloudAmber} name="Zoiko Cloud" status="Optional" />
        </div>
      </div>
    </section>
  );
}

function ServiceTag({
  top,
  icon,
  name,
  status,
  current = false,
}: {
  top: string;
  icon: string;
  name: string;
  status: string;
  current?: boolean;
}) {
  return (
    <div
      style={{ top }}
      className={`absolute right-[3%] flex w-[45%] items-center gap-[12px] rounded-[14px] bg-white px-[14px] py-[14px] shadow-[0_14px_30px_rgba(0,0,0,0.25)] ${
        current
          ? "border-2 border-[#40D4B2]"
          : "border-2 border-dashed border-[#E8B54A]"
      }`}
    >
      <span
        className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full ${
          current ? "bg-[#E3F6F1]" : "bg-[#FDF3DF]"
        }`}
      >
        <Image src={icon} alt="" width={16} height={16} aria-hidden />
      </span>
      <span className="flex flex-col">
        <span className="font-sans text-[14.5px] font-bold text-[#0B2236]">{name}</span>
        <span
          className={`${MONO_LABEL} ${current ? "text-[#12806E]" : "text-[#B7791F]"}`}
        >
          {status}
        </span>
      </span>
    </div>
  );
}
