import Image from "next/image";
import Link from "next/link";
import { legalLinks } from "@/lib/navigation";
import { RegionMenu } from "../TopBar";

export default function FooterBottom() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Glowing particle waves along the bottom edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[194px]">
        <Image src="/footer/footer-bottom-waves.webp" alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </div>

      <div className="container-x pt-6">
        <div className="flex flex-wrap items-center gap-y-3 pb-5">
          <div className="mr-4 [&_button]:!px-0 [&_button]:text-[15px] [&_button]:text-white">
            <RegionMenu align="left" label="Country / Currency" openUp />
          </div>
          {legalLinks.map((l) => (
            <span key={l.label} className="flex items-center">
              {/* Every link, including the first after the Country / Currency menu, gets a leading divider */}
              <span aria-hidden className="mx-3.5 h-4 w-px bg-white/25" />
              <Link href={l.href} className="text-sm text-slate-300 transition-colors hover:text-brand-300">
                {l.label}
              </Link>
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 pb-28 text-sm text-slate-300 sm:flex-row sm:items-center sm:gap-4 sm:pb-24">
          <p>© {new Date().getFullYear()} Zoiko Tech Inc. All rights reserved.</p>
          <span aria-hidden className="hidden sm:inline">•</span>
          <Link href="/legal/registrar-and-registry-terms" className="transition-colors hover:text-brand-300">
            Market-specific operator and sponsoring registrar disclosures
          </Link>
        </div>
      </div>
    </div>
  );
}
