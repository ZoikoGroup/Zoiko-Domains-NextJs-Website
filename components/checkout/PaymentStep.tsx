"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, ArrowLeft, Check, CreditCard, FileCheck2, Loader2, Lock, Pencil } from "lucide-react";
import clsx from "clsx";
import { useCart } from "@/lib/cart";
import { checkout, useCheckout } from "@/lib/checkout";
import CheckoutShell, { OrderSummary } from "./CheckoutShell";
import { Button, Card, Checkbox, Field, Input, StepSkeleton } from "./ui";
import { money, renewalDate, summarize, tldFor } from "./pricing";
import { useStepGuard } from "./useStepGuard";

type Brand = "Visa" | "Mastercard" | "Amex" | null;
const brandOf = (n: string): Brand => (/^4/.test(n) ? "Visa" : /^(5[1-5]|2[2-7])/.test(n) ? "Mastercard" : /^3[47]/.test(n) ? "Amex" : null);

const formatCard = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 16);
  return d.replace(/(.{4})/g, "$1 ").trim();
};
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

const PROCESS = ["Rechecking domain availability", "Authorizing payment", "Registering your domain"];

function BrandChip({ name, active }: { name: Exclude<Brand, null>; active: boolean }) {
  const style = { Visa: "text-[#1a1f71] italic", Mastercard: "text-[#eb001b]", Amex: "text-[#2e77bb]" }[name];
  return (
    <span className={clsx("rounded-md border bg-white px-2 py-1 text-[10px] font-extrabold tracking-wide transition-all", style, active ? "scale-110 border-ck-ink shadow" : "border-ck-line opacity-60")}>
      {name === "Mastercard" ? "MC" : name.toUpperCase()}
    </span>
  );
}

function ReviewCol({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-ck-cream/70 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">{title}</h3>
        <Link href={href} className="inline-flex items-center gap-1 text-xs font-semibold text-ck-teal hover:underline">
          <Pencil className="h-3 w-3" /> Edit
        </Link>
      </div>
      <div className="space-y-0.5 text-sm text-ck-ink">{children}</div>
    </div>
  );
}

export default function PaymentStep() {
  const router = useRouter();
  const items = useCart();
  const [state] = useCheckout();
  const [placing, setPlacing] = useState(false);
  const ok = useStepGuard(["cart", "details"], placing);

  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [agree, setAgree] = useState({ terms: false, renew: false, marketing: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState(-1);
  const [declined, setDeclined] = useState(false);

  const summary = summarize(items, state, true);
  const reg = state.registrant;
  const digits = card.number.replace(/\s/g, "");
  const brand = brandOf(digits);
  const anyAuto = items.some((i) => state.autoRenew[i.domain] !== false);

  const set = (k: keyof typeof card, v: string) => {
    setCard((c) => ({ ...c, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
    setDeclined(false);
  };

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!card.name.trim()) err.name = "Enter the name on the card.";
    if (digits.length < 15) err.number = "Enter a valid card number.";
    const [mm, yy] = card.expiry.split("/").map(Number);
    const now = new Date();
    if (!mm || mm > 12 || !yy || 2000 + yy < now.getFullYear() || (2000 + yy === now.getFullYear() && mm < now.getMonth() + 1)) err.expiry = "Enter a valid expiry date.";
    if (!/^\d{3,4}$/.test(card.cvc)) err.cvc = "Enter the 3 or 4 digit code.";
    if (!agree.terms) err.terms = "Please accept to continue.";
    if (anyAuto && !agree.renew) err.renew = "Please authorize auto-renewal, or turn it off in Details.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setDeclined(false);
    setPhase(0);
    setTimeout(() => setPhase(1), 900);
    setTimeout(() => {
      if (digits === "4000000000000002") {
        setPhase(-1);
        setDeclined(true);
        return;
      }
      setPhase(2);
      setTimeout(() => {
        setPlacing(true);
        checkout.finish({
          id: `ZD-ORD-${Math.floor(10000 + Math.random() * 89999)}`,
          firstName: reg?.firstName ?? "",
          email: reg?.email ?? "",
          cardBrand: brand ?? "Card",
          cardLast4: digits.slice(-4),
          domains: items.map((i) => i.domain),
          lines: [...summary.domainLines.map(({ label, detail, amount }) => ({ label, detail, amount })), ...summary.serviceLines],
          subtotal: summary.subtotal,
          discount: summary.discount,
          tax: summary.tax ?? 0,
          taxLabel: summary.taxLabel,
          total: summary.total,
          placedAt: new Date().toISOString(),
        });
        router.replace("/checkout/confirmation");
      }, 1000);
    }, 2000);
  };

  const processing = phase >= 0;

  return (
    <CheckoutShell step={2} aside={ok && <OrderSummary summary={summary} count={items.length} editCart totalLabel="Total today" />}>
      {!ok || !reg ? (
        <StepSkeleton />
      ) : (
        <form onSubmit={pay} noValidate className="space-y-6">
          <Link href="/checkout/registrant" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ck-ink hover:text-ck-teal">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to details
          </Link>
          <header>
            <h1 className="text-3xl font-extrabold !text-ck-ink sm:text-4xl">Review and pay</h1>
            <p className="mt-2 text-sm text-slate-600">Check everything once more. You won&apos;t be charged until you select Pay.</p>
          </header>

          <Card>
            <div className="grid gap-3 md:grid-cols-3">
              <ReviewCol title="Registrant" href="/checkout/registrant">
                <p className="font-semibold">
                  {reg.firstName} {reg.lastName}
                </p>
                {reg.org && <p>{reg.org}</p>}
                <p className="truncate text-slate-600">{reg.email}</p>
                <p className="text-slate-600">{reg.country}</p>
              </ReviewCol>
              <ReviewCol title="Billing & tax" href="/checkout/registrant">
                <p className="font-semibold">{state.billing.sameAsRegistrant ? "Same as registrant" : state.billing.address1}</p>
                <p className="text-slate-600">{state.billing.sameAsRegistrant ? reg.country : `${state.billing.city}, ${state.billing.country}`}</p>
                <p className="text-slate-600">{summary.taxLabel}</p>
              </ReviewCol>
              <ReviewCol title="Renewals" href="/checkout/registrant">
                {items.map((i) => {
                  const on = state.autoRenew[i.domain] !== false;
                  return (
                    <p key={i.domain}>
                      <span className="font-mono font-semibold">{i.domain}</span>
                      <span className="block text-xs text-slate-600">{on ? `Auto-renews ${renewalDate(i.years)} · ${money(tldFor(i.domain).renew)}` : "Auto-renew off"}</span>
                    </p>
                  );
                })}
              </ReviewCol>
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-lg font-bold !text-ck-ink">
                <CreditCard className="h-5 w-5 text-ck-teal" /> Payment method
              </h2>
              <div className="flex gap-1.5">
                {(["Visa", "Mastercard", "Amex"] as const).map((b) => (
                  <BrandChip key={b} name={b} active={brand === b} />
                ))}
              </div>
            </div>

            <AnimatePresence>
              {declined && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mb-5 flex gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <strong>Your card was declined.</strong> Nothing was charged and your domains are still held for you. Try another card or contact your bank.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name on card" error={errors.name} className="sm:col-span-2">
                {(id, d) => <Input id={id} aria-describedby={d} value={card.name} onChange={(e) => set("name", e.target.value)} autoComplete="cc-name" invalid={!!errors.name} disabled={processing} />}
              </Field>
              <Field label="Card number" error={errors.number} className="sm:col-span-2">
                {(id, d) => (
                  <div className="relative">
                    <Input
                      id={id}
                      aria-describedby={d}
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={(e) => set("number", formatCard(e.target.value))}
                      invalid={!!errors.number}
                      disabled={processing}
                      className={clsx("pr-12 font-mono tracking-wider", (errors.number || declined) && "animate-ck-shake")}
                    />
                    <Lock className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                )}
              </Field>
              <Field label="Expiry (MM/YY)" error={errors.expiry}>
                {(id, d) => <Input id={id} aria-describedby={d} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => set("expiry", formatExpiry(e.target.value))} invalid={!!errors.expiry} disabled={processing} className="font-mono" />}
              </Field>
              <Field label="Security code (CVC)" error={errors.cvc}>
                {(id, d) => <Input id={id} aria-describedby={d} inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={(e) => set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))} invalid={!!errors.cvc} disabled={processing} className="font-mono" />}
              </Field>
            </div>
            <p className="mt-4 flex gap-2 text-xs text-slate-600">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ck-teal" /> In production these fields are hosted by our payment provider, so your card details never touch Zoiko servers.
            </p>
            <p className="mt-2 rounded-lg bg-ck-cream px-3 py-2 font-mono text-[11px] text-slate-600">Prototype test cards: 4242 4242 4242 4242 (success) · 4000 0000 0000 0002 (declined)</p>
          </Card>

          <Card>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold !text-ck-ink">
              <FileCheck2 className="h-5 w-5 text-ck-teal" /> Agreements
            </h2>
            <div className="space-y-4">
              <div>
                <Checkbox id="ag-terms" checked={agree.terms} invalid={!!errors.terms} onChange={(v) => { setAgree((a) => ({ ...a, terms: v })); setErrors((e) => ({ ...e, terms: "" })); }}>
                  I agree to the{" "}
                  <Link href="/legal/terms" className="font-semibold underline underline-offset-2">Terms of Service</Link>, the{" "}
                  <Link href="/legal/registration-agreement" className="font-semibold underline underline-offset-2">Domain Registration Agreement</Link> and the{" "}
                  <Link href="/legal/privacy" className="font-semibold underline underline-offset-2">Privacy Policy</Link>.
                </Checkbox>
                {errors.terms && <p className="mt-1 ml-8 text-xs text-rose-600">{errors.terms}</p>}
              </div>
              {anyAuto && (
                <div>
                  <Checkbox id="ag-renew" checked={agree.renew} invalid={!!errors.renew} onChange={(v) => { setAgree((a) => ({ ...a, renew: v })); setErrors((e) => ({ ...e, renew: "" })); }}>
                    I authorize Zoiko to charge this card for automatic renewals at the renewal prices shown, until I turn auto-renew off.
                  </Checkbox>
                  {errors.renew && <p className="mt-1 ml-8 text-xs text-rose-600">{errors.renew}</p>}
                </div>
              )}
              <Checkbox id="ag-mkt" checked={agree.marketing} onChange={(v) => setAgree((a) => ({ ...a, marketing: v }))}>
                <span className="text-slate-600">Send me occasional product news and offers (optional).</span>
              </Checkbox>
            </div>
          </Card>

          <div className="flex flex-col gap-4 rounded-2xl bg-ck-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-white/60">Total today</p>
              <p className="text-2xl font-extrabold">
                {money(summary.total)} <span className="text-sm font-medium text-white/60">USD {summary.tax ? `incl. ${summary.taxLabel.split(" ")[0]}` : ""}</span>
              </p>
            </div>
            <motion.button
              type="submit"
              disabled={processing}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-ck-lime px-7 py-3.5 text-sm font-bold text-ck-ink transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_#d7ed36] disabled:translate-y-0"
            >
              {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              {processing ? "Processing" : `Pay ${money(summary.total)} USD`}
            </motion.button>
          </div>
        </form>
      )}

      {/* Processing overlay */}
      <AnimatePresence>
        {processing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-ck-ink/70 p-4 backdrop-blur-sm" role="status" aria-live="polite">
            <motion.div initial={{ scale: 0.92, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-ck-lime">
                <Loader2 className="h-7 w-7 animate-spin text-ck-ink" />
              </div>
              <p className="text-center text-lg font-bold text-ck-ink">Placing your order</p>
              <p className="mb-5 text-center text-xs text-slate-500">Please don&apos;t close this page.</p>
              <ol className="space-y-3">
                {PROCESS.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <span className={clsx("grid h-6 w-6 place-items-center rounded-full transition-colors duration-300", i < phase ? "bg-ck-ink text-ck-lime" : i === phase ? "bg-ck-lime text-ck-ink" : "bg-slate-100 text-slate-400")}>
                      {i < phase ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i === phase ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <span className="text-[10px] font-bold">{i + 1}</span>}
                    </span>
                    <span className={clsx(i <= phase ? "font-semibold text-ck-ink" : "text-slate-400")}>{p}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CheckoutShell>
  );
}
