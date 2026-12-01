import { Target, Eye } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Globe from "@/components/ui/Globe";

export default function Mission() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal direction="right" className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="relative rounded-[2.5rem] bg-ink-900 p-8 shadow-2xl">
            <Globe className="w-full" />
          </div>
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">A domain is more than an address</h2>
            <p className="mt-4 text-lg text-slate-600">
              It&apos;s the first thing customers see, the start of every email and the foundation of your brand. We built Zoiko Domains so that owning
              one never feels complicated, expensive or risky.
            </p>
          </Reveal>
          {[
            { icon: Target, title: "Our mission", text: "Give every person and business a trustworthy home online, with honest pricing and protection built in." },
            { icon: Eye, title: "Our vision", text: "A connected Zoiko ecosystem where domains, email and cloud work together seamlessly." },
          ].map((b, i) => (
            <Reveal key={b.title} delay={0.1 + i * 0.1}>
              <div className="flex gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-brand-300 hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <b.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{b.title}</h3>
                  <p className="mt-1 text-slate-600">{b.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
