import { Headphones, Layers, Lock, Tag, Zap } from "lucide-react";

const features = [
  { Icon: Tag, title: "Transparent Pricing", text: "Clear registration and renewal costs" },
  { Icon: Lock, title: "Secure & Reliable", text: "Industry-leading DNS and protection" },
  { Icon: Zap, title: "Fast & Simple", text: "Search, register and manage with ease" },
  { Icon: Headphones, title: "Expert Support", text: "Global, responsive assistance" },
  { Icon: Layers, title: "Built to Grow", text: "Scalable solutions for any stage" },
];

/** Strip of five value props between the link grid and the office details. */
export default function FooterFeatures() {
  return (
    <ul className="grid grid-cols-1 gap-y-5 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-0 lg:px-2">
      {features.map(({ Icon, title, text }, i) => (
        <li key={title} className={i > 0 ? "flex items-center gap-4 lg:border-l lg:border-white/15 lg:px-6" : "flex items-center gap-4 lg:px-6"}>
          <Icon className="h-9 w-9 shrink-0 text-lime-300" strokeWidth={1.6} />
          <div>
            <p className="font-display text-base font-bold text-white">{title}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-slate-300">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
