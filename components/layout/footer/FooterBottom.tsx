import Link from "next/link";
import { legalLinks } from "@/lib/navigation";
import { RegionMenu } from "../TopBar";

export default function FooterBottom() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="container-x pt-8">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-start lg:gap-6">
          <div className="shrink-0 [&_button]:!px-0 [&_button]:text-xs">
            <span className="sr-only">Country / Currency</span>
            <RegionMenu align="left" />
          </div>
          <ul className="flex flex-wrap items-center gap-y-2 text-xs text-slate-400">
            {legalLinks.map((l, i) => (
              <li key={l.label} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3 h-3 w-px bg-white/15" />}
                <Link href={l.href} className="transition-colors hover:text-brand-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 py-6 pb-24 text-xs text-slate-400 sm:flex-row sm:items-center sm:gap-3 sm:pb-28">
          <p>© {new Date().getFullYear()} Zoiko Tech Inc. All rights reserved.</p>
          <span aria-hidden className="hidden sm:inline">•</span>
          <Link href="/registrar-disclosures" className="transition-colors hover:text-brand-300">
            Market-specific operator and sponsoring registrar disclosures
          </Link>
        </div>
      </div>

      {/* Animated waves */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 overflow-hidden">
        <svg viewBox="0 0 2880 160" preserveAspectRatio="none" className="absolute bottom-0 h-full w-[200%] animate-wave opacity-60">
          <path d="M0 110 C 360 40 720 160 1080 90 S 1800 30 2160 100 S 2700 150 2880 80 L2880 160 L0 160Z" fill="url(#wave-a)" />
          <defs>
            <linearGradient id="wave-a" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#19b89d" stopOpacity=".35" />
              <stop offset="1" stopColor="#071a26" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <svg viewBox="0 0 2880 160" preserveAspectRatio="none" className="absolute bottom-0 h-3/4 w-[200%] animate-wave opacity-70 [animation-direction:alternate-reverse] [animation-duration:18s]">
          {[0, 8, 16, 24, 32].map((o) => (
            <path key={o} d={`M0 ${100 + o} C 480 ${40 + o} 960 ${150 + o} 1440 ${90 + o} S 2400 ${30 + o} 2880 ${100 + o}`} fill="none" stroke="#34d3b6" strokeOpacity={0.35 - o / 120} strokeWidth="1" />
          ))}
        </svg>
      </div>
    </div>
  );
}
