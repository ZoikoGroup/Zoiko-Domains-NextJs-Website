import { Fragment } from "react";
import Image from "next/image";
import { Globe, Lock, MapPin, ShieldCheck } from "lucide-react";

/* Brand marks (lucide no longer ships brand icons). */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.3" />
    <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
    <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor" />
    <path d="M10 8.8v6.4l5.4-3.2z" fill="#04202b" />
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
  { name: "YouTube", href: "https://www.youtube.com/@ZoikoDomains", Icon: YouTubeIcon },
  { name: "X", href: "https://x.com", Icon: XIcon },
];

const offices = [
  { title: "Global Headquarters", lines: ["Zoiko Tech Inc.", "1401 21st Street, Suite R", "Sacramento, CA 95811, United States"] },
  { title: "European Headquarters – UK", lines: ["Zoiko Tech Inc.", "167–169 Great Portland Street", "5th Floor, London W1W 5PF, United Kingdom"] },
];

const badges = [
  { Icon: Globe, title: "ICANN", text: "Accredited Registrar*" },
  { Icon: Lock, title: "DNSSEC", text: "Enabled" },
];

/** Office addresses, social links and compliance badges, with the dotted world map behind the first office. */
export default function FooterInfo() {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:flex xl:items-start xl:justify-between xl:gap-0">
      <Image src="/footer/world-map-dots.webp" alt="" width={228} height={107} className="hidden h-auto w-[180px] shrink-0 xl:block 2xl:w-[215px]" />

      {offices.map((o, i) => (
        // Office columns take the leftover width and may wrap, so the row never overflows on narrower desktops.
        <address key={o.title} className={`flex min-w-0 gap-2.5 not-italic xl:flex-1 xl:px-4 ${i > 0 ? "xl:border-l xl:border-white/15" : ""}`}>
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lime-300" />
          <div className="min-w-0">
            <p className="font-display text-base leading-snug font-bold text-white">{o.title}</p>
            <div className="mt-2 text-[13px] leading-[1.4] text-slate-200">
              {o.lines.map((l) => (
                <p key={l}>
                  {/* Wrap only at commas, so "United States" never splits across lines. */}
                  {l.split(", ").map((part, j, all) => (
                    <Fragment key={part}>
                      <span className="whitespace-nowrap">
                        {part}
                        {j < all.length - 1 && ","}
                      </span>
                      {j < all.length - 1 && " "}
                    </Fragment>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </address>
      ))}

      <div className="shrink-0 xl:self-center xl:border-l xl:border-white/15 xl:px-5">
        <p className="font-display text-base font-bold text-white">Follow Us</p>
        <ul className="mt-4 flex flex-wrap gap-2.5 xl:flex-nowrap">
          {socials.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="grid h-9 w-9 place-items-center rounded-md border border-white/70 text-white transition hover:-translate-y-0.5 hover:border-lime-300 hover:bg-lime-300 hover:text-ink-950"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="shrink-0 xl:self-center xl:border-l xl:border-white/15 xl:pl-5">
        <p className="flex items-center gap-2 font-display text-base font-bold text-white">
          <ShieldCheck className="h-5 w-5 text-lime-300" /> Trusted &amp; Compliant
        </p>
        <ul className="mt-4 flex flex-wrap gap-2.5 xl:flex-nowrap">
          {badges.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-center gap-2 rounded-lg border border-white/60 px-2.5 py-1.5 whitespace-nowrap">
              <Icon className="h-5 w-5 shrink-0 text-white" strokeWidth={1.6} />
              <span className="leading-tight">
                <span className="block text-sm font-bold text-white">{title}</span>
                <span className="block text-[11px] text-slate-200">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
