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
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/brand/zoiko-domains-icon.webp"
      alt=""
      aria-hidden
      width={1025}
      height={1025}
      className={clsx("h-6 w-6 rounded-[6px] object-contain", className)}
    />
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
        width={3350}
        height={496}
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
