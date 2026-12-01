import clsx from "clsx";
import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, description, align = "center", tone = "light", className }: Props) {
  const dark = tone === "dark";
  return (
    <div className={clsx(align === "center" ? "mx-auto text-center" : "text-left", "max-w-2xl", className)}>
      {eyebrow && (
        <Reveal>
          <span
            className={clsx(
              "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase",
              dark ? "bg-brand-400/10 text-brand-300 ring-1 ring-brand-400/30" : "bg-brand-50 text-brand-700 ring-1 ring-brand-200",
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse-ring" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className={clsx("mt-4 text-3xl font-bold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]", dark && "!text-white")}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={clsx("mt-4 text-base sm:text-lg", dark ? "text-slate-300" : "text-slate-600")}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
