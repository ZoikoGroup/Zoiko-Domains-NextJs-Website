import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const included = [
  "Free WHOIS privacy (where eligible)",
  "Registrar lock & transfer protection",
  "DNS management with anycast network",
  "DNSSEC support",
  "Email & URL forwarding",
  "Auto‑renew with reminders",
  "2FA & passkey sign‑in",
  "24/7 expert support",
];

export default function Included() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Every domain includes" title="No hidden extras. Ever." />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {included.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.05} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                <Check className="h-4 w-4" />
              </span>
              <span className="font-medium text-slate-800">{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
