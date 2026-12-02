"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";

/* Brand marks (lucide no longer ships brand icons). */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.3" />
    <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
    <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor" />
    <path d="M10 8.8v6.4l5.4-3.2z" fill="#0b3440" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com", Icon: LinkedInIcon },
  { name: "Facebook", href: "https://www.facebook.com", Icon: FacebookIcon },
  { name: "Instagram", href: "https://www.instagram.com", Icon: InstagramIcon },
  { name: "YouTube", href: "https://www.youtube.com", Icon: YouTubeIcon },
  { name: "X", href: "https://x.com", Icon: XIcon },
];

const offices = [
  { title: "Global Headquarters", lines: ["Zoiko Tech Inc.", "1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"] },
  { title: "European Headquarters — UK", lines: ["Zoiko Tech Inc.", "167–169 Great Portland Street,", "5th Floor London W1W 5PF", "United Kingdom"] },
];

/** "ZOIKO DOMAINS" wordmark with the amber swoosh under ZOIKO. */
function Wordmark() {
  return (
    <p className="relative inline-block font-display text-[1.65rem] leading-none tracking-[0.04em] text-white uppercase">
      <span className="font-extrabold">Zoiko</span> <span className="font-light">Domains</span>
      <svg viewBox="0 0 110 10" className="absolute -bottom-2.5 left-0 h-2.5 w-[42%]" aria-hidden>
        <path d="M2 7 Q 55 -1 108 5" fill="none" stroke="#f5a524" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </p>
  );
}

export default function FooterBrandCard() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden rounded-[22px] border border-brand-400/35 bg-gradient-to-r from-[#0b3440] via-[#0c3a46] to-[#0b3440]"
      >
        {/* Globe artwork on the right, fading into the card */}
        <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-[60%] sm:w-[420px]">
          <Image src="/footer/brand-card-globe.webp" alt="" fill sizes="420px" className="object-cover object-left" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c3a46] via-[#0c3a46]/40 to-transparent" />
        </div>

        <div className="grid gap-8 px-6 py-7 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.05fr_auto] lg:gap-0">
          <div className="lg:pr-8">
            <Wordmark />
            <p className="mt-7 text-base font-semibold text-white">Your place in the digital world.</p>
            <p className="mt-3 font-mono text-[13px] font-medium text-brand-300">Discover. Establish. Connect. Protect.</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">Zoiko Domains is a domain services brand of Zoiko Tech Inc., United States.</p>
          </div>

          {offices.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="flex gap-3.5 lg:px-6"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
              <address className="not-italic">
                <p className="font-display text-base font-bold text-white">{o.title}</p>
                <div className="mt-2 space-y-0.5">
                  {o.lines.map((l) => (
                    <p key={l} className="text-[15px] leading-relaxed text-slate-300">
                      {l}
                    </p>
                  ))}
                </div>
              </address>
            </motion.div>
          ))}

          <div className="lg:self-center lg:border-l lg:border-white/15 lg:pl-7">
            <p className="font-display text-base font-bold text-white">Follow Us</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {socials.map(({ name, href, Icon }, i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300, damping: 18 }}
                >
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-lg border border-white/80 bg-[#0b3440]/60 text-white backdrop-blur transition hover:-translate-y-1 hover:border-brand-300 hover:bg-brand-400 hover:text-ink-900"
                  >
                    <Icon />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
