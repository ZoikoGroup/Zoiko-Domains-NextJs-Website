/** Shared lime accents for the Montserrat-headed home sections (Ecosystem, FAQ, closing CTA). */

export const montserrat = "font-[family-name:var(--font-montserrat)]";

/** Lime band behind the lower half of a phrase, like a highlighter stroke. */
export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="box-decoration-clone bg-[linear-gradient(transparent_58%,#D8F21C_58%,#D8F21C_92%,transparent_92%)] px-1">{children}</span>;
}

/** Short lime bar + monospace label shown above a section title. */
export function LimeEyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[12px] font-semibold tracking-[0.18em] uppercase ${tone === "dark" ? "text-white/85" : "text-[#4c5a12]"}`}>
      <span aria-hidden className={`h-[3px] w-[22px] rounded-full ${tone === "dark" ? "bg-white/85" : "bg-[#D8F21C]"}`} />
      {children}
    </p>
  );
}
