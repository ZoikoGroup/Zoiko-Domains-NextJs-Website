import Link from "next/link";
import { Globe2, Mail, Cloud, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const products = [
  { icon: Globe2, name: "Zoiko Domains", text: "Find, register, transfer and protect domain names.", href: "/" },
  { icon: Mail, name: "Zoiko Mail", text: "Professional, secure email on your own domain.", href: "/zoiko-mail" },
  { icon: Cloud, name: "Zoiko Cloud", text: "Hosting and cloud infrastructure that scales with you.", href: "/zoiko-cloud" },
];

export default function Ecosystem() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 py-20 sm:py-28">
      <div className="bg-dots absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x">
        <SectionHeading tone="dark" eyebrow="Zoiko Ecosystem" title="Part of something bigger" description="Zoiko Domains works hand in hand with the rest of the Zoiko Tech family." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <Link
                href={p.href}
                className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand-400/50 hover:bg-white/[0.06]"
              >
                <p.icon className="h-9 w-9 text-brand-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                <h3 className="mt-6 flex items-center gap-2 text-xl font-bold !text-white">
                  {p.name}
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300" />
                </h3>
                <p className="mt-2 text-slate-400">{p.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
