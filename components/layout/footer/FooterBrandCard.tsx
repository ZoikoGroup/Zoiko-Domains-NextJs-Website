"use client";

import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import Globe from "@/components/ui/Globe";

const socials = [
  { label: "in", name: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "f", name: "Facebook", href: "https://www.facebook.com" },
  { label: "ig", name: "Instagram", href: "https://www.instagram.com" },
  { label: "yt", name: "YouTube", href: "https://www.youtube.com" },
  { label: "X", name: "X (Twitter)", href: "https://x.com" },
];

const offices = [
  {
    title: "Global Headquarters",
    lines: ["Zoiko Tech Inc.", "1401 21st Street, Suite R,", "Sacramento, CA 95811, USA"],
  },
  {
    title: "European Headquarters — UK",
    lines: ["Zoiko Tech Inc.", "167–169 Great Portland Street, 5th Floor,", "London W1W 5PF, United Kingdom"],
  },
];

export default function FooterBrandCard() {
  return (
    <div className="container-x">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl p-px"
      >
        {/* Rotating glow border */}
        <div className="absolute inset-[-150%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,#34d3b6_60deg,transparent_120deg,transparent_360deg)]" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-brand-400/30" />

        <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-ink-800 via-[#0b3a42] to-ink-850">
          <div className="bg-dots pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
          <Globe className="pointer-events-none absolute -right-20 -bottom-28 w-80 opacity-50 lg:-right-10 lg:-bottom-32 lg:w-96" dots={false} />

          <div className="relative grid gap-8 p-6 sm:p-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.2fr_auto] lg:items-center lg:gap-0 lg:divide-x lg:divide-white/10">
            <div className="flex items-start gap-4 lg:pr-8">
              <LogoMark className="mt-1 hidden h-9 w-9 sm:block" />
              <div>
                <p className="font-display text-xl font-extrabold tracking-wide text-white uppercase">Zoiko Domains</p>
                <p className="mt-1 text-sm text-slate-300">A Zoiko Tech Inc. brand</p>
                <p className="text-sm text-slate-300">Discover. Establish. Connect. Protect.</p>
              </div>
            </div>

            {offices.map((o, i) => (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex gap-3 lg:px-8"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                <address className="not-italic">
                  <p className="font-display text-sm font-bold text-white">{o.title}</p>
                  {o.lines.map((l) => (
                    <p key={l} className="text-[13.5px] leading-relaxed text-slate-300">
                      {l}
                    </p>
                  ))}
                </address>
              </motion.div>
            ))}

            <div className="lg:pl-8">
              <p className="font-display text-sm font-bold text-white">Follow Us</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {socials.map((s, i) => (
                  <motion.li
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid h-10 w-10 place-items-center rounded-lg border border-white/25 bg-ink-900/40 font-mono text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-400 hover:text-ink-900 hover:shadow-[0_8px_20px_-6px_rgba(52,211,182,0.8)]"
                    >
                      {s.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
