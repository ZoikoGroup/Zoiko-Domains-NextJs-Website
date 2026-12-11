import Link from "next/link";
import clsx from "clsx";

type Props = {
  variant?: "default" | "caps";
  className?: string;
  /** Hides the wordmark (icon only). */
  markOnly?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={clsx("h-6 w-6", className)}>
      <defs>
        <linearGradient id="zoiko-mark" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0f9481" />
          <stop offset="1" stopColor="#5de6cb" />
        </linearGradient>
      </defs>
      <path d="M5 19 L19 5" stroke="url(#zoiko-mark)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M3.5 14.5 L9.5 8.5" stroke="#19b89d" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Brand logo image on a white rounded badge (as used in the site header). */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Zoiko Domains home"
      className={clsx(
        "inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-black/5 transition hover:shadow-md sm:px-4 sm:py-2.5",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/zoiko-domains-logo.webp"
        alt="Zoiko Domains"
        width={960}
        height={110}
        className="h-6 w-auto sm:h-7"
      />
    </Link>
  );
}

export default function Logo({ variant = "default", className, markOnly }: Props) {
  return (
    <Link href="/" aria-label="Zoiko Domains home" className={clsx("group inline-flex items-center gap-2.5", className)}>
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110" />
      {!markOnly && (
        <span
          className={clsx(
            "font-display font-bold text-white",
            variant === "caps" ? "text-base tracking-wide uppercase sm:text-lg" : "text-xl tracking-tight sm:text-[1.4rem]",
          )}
        >
          Zoiko Domains
        </span>
      )}
    </Link>
  );
}
