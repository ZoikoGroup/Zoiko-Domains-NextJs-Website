import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

const stats = [
  { value: 500, suffix: "+", label: "Domain extensions" },
  { value: 99.99, decimals: 2, suffix: "%", label: "DNS uptime" },
  { value: 24, suffix: "/7", label: "Expert support" },
  { value: 190, suffix: "+", label: "Countries served" },
];

export default function Stats() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-white p-6 text-center sm:p-10">
              <p className="font-display text-3xl font-extrabold text-slate-900 sm:text-5xl">
                <CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
