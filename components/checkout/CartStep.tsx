"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Info, KeyRound, Lock, Plus, Search, ShieldCheck, Server, Tag, Trash2, EyeOff, RefreshCw } from "lucide-react";
import clsx from "clsx";
import { cart, useCart } from "@/lib/cart";
import { checkout, useCheckout } from "@/lib/checkout";
import CheckoutShell, { OrderSummary } from "./CheckoutShell";
import { Button, Card, Input, LimeCheck, Select } from "./ui";
import { SERVICES, checkPromo, money, renewalDate, summarize, termTotal, termsFor, tldFor } from "./pricing";

const INCLUDED = [
  { icon: EyeOff, t: "Registration-data privacy", d: "Where the registry allows it" },
  { icon: KeyRound, t: "DNSSEC", d: "Signed zone protection" },
  { icon: Server, t: "Authoritative DNS", d: "Fast, global nameservers" },
  { icon: Lock, t: "Registrar lock", d: "Blocks unwanted transfers" },
];

const INCLUDED_DETAIL = [
  "Registration-data privacy: your personal contact details are kept out of public lookup results where the registry allows it.",
  "DNSSEC: sign your zone in one click to protect visitors from forged DNS answers.",
  "Authoritative DNS: anycast nameservers with unlimited records and a simple editor.",
  "Registrar lock: transfers away are blocked until you unlock the domain yourself.",
  "Renewal reminders by email 30, 7 and 1 days before each renewal date.",
  ".uk domains: registrant details are verified by Nominet, the .uk registry, and privacy is applied by default for individuals.",
];

function CartItemCard({ domain, years, autoRenew }: { domain: string; years: number; autoRenew: boolean }) {
  const t = tldFor(domain);
  const [manage, setManage] = useState(false);
  const [choice, setChoice] = useState(autoRenew);
  const [saved, setSaved] = useState(false);
  const name = domain.slice(0, domain.length - t.tld.length);

  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40, height: 0, marginTop: 0 }} transition={{ duration: 0.35 }}>
      <Card className="group transition-shadow duration-300 hover:shadow-[0_16px_40px_-28px_rgba(36,40,33,0.5)]">
        <div className="flex flex-wrap items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ck-ink font-mono text-sm font-bold text-ck-lime transition-transform duration-300 group-hover:-rotate-6">{t.tld}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate font-mono text-lg font-bold text-ck-ink">
                {name}
                <span className="text-ck-teal">{t.tld}</span>
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-ck-lime px-2.5 py-0.5 text-[11px] font-bold text-ck-ink">
                <Check className="h-3 w-3" strokeWidth={3.5} /> Available
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">{t.label}</p>
          </div>
          <button
            type="button"
            onClick={() => cart.remove(domain)}
            aria-label={`Remove ${domain}`}
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1.3fr)_1fr_1fr_auto] sm:items-end">
          <label className="text-xs font-semibold text-ck-ink">
            Registration term
            <Select className="mt-1.5" value={years} onChange={(e) => {
              const y = Number(e.target.value);
              cart.update(domain, { years: y, total: termTotal(t, y) });
            }}>
              {termsFor(t).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "year" : "years"}
                </option>
              ))}
            </Select>
          </label>
          <div className="text-xs">
            <p className="text-slate-500">First-term price</p>
            <p className="mt-1 text-sm font-semibold text-ck-ink">
              {money(t.register)}
              <span className="font-normal text-slate-500">/{t.period === 1 ? "yr" : `${t.period} yrs`}</span>
            </p>
          </div>
          <div className="text-xs">
            <p className="text-slate-500">Renewal price</p>
            <p className="mt-1 text-sm font-semibold text-ck-ink">
              {money(t.renew)}
              <span className="font-normal text-slate-500">/{t.period === 1 ? "yr" : `${t.period} yrs`}</span>
            </p>
          </div>
          <motion.p key={years} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-right text-2xl font-extrabold text-ck-ink">
            {money(termTotal(t, years))}
          </motion.p>
        </div>

        <div className={clsx("mt-5 flex flex-wrap items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors", autoRenew ? "bg-ck-lime-soft" : "bg-amber-50")}>
          <RefreshCw className={clsx("h-4 w-4 shrink-0", autoRenew ? "text-ck-teal" : "text-amber-600")} />
          <p className="flex-1 text-ck-ink">
            {autoRenew ? (
              <>
                <strong>Auto-renewal is on.</strong> Your domain will renew on {renewalDate(years)} at {money(t.renew)}/{t.period === 1 ? "year" : `${t.period} years`}.
              </>
            ) : (
              <>
                <strong>Auto-renewal is off.</strong> We&apos;ll remind you before {renewalDate(years)} so you can renew manually.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              setChoice(autoRenew);
              setManage((m) => !m);
            }}
            aria-expanded={manage}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ck-ink underline decoration-ck-ink/30 underline-offset-4 hover:decoration-ck-ink"
          >
            Manage renewal <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform", manage && "rotate-180")} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {manage && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
              <fieldset className="mt-3 rounded-xl border border-ck-line p-4">
                <legend className="px-1 text-xs font-bold text-ck-ink">Renewal setting for {domain}</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    { v: true, t: "Auto-renew on", d: "Renews automatically using your saved payment method." },
                    { v: false, t: "Auto-renew off", d: "You renew manually before the expiry date." },
                  ].map((o) => (
                    <label
                      key={o.t}
                      className={clsx(
                        "flex cursor-pointer gap-3 rounded-lg border p-3 transition",
                        choice === o.v ? "border-ck-ink bg-ck-cream" : "border-ck-line hover:border-slate-400",
                      )}
                    >
                      <input type="radio" name={`renew-${domain}`} checked={choice === o.v} onChange={() => setChoice(o.v)} className="mt-1 accent-[#242821]" />
                      <span>
                        <span className="block text-sm font-semibold text-ck-ink">{o.t}</span>
                        <span className="text-xs text-slate-600">{o.d}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 flex gap-2 text-xs text-slate-600">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Either way, we email reminders 30, 7 and 1 days before renewal. You can change this any time in My Domains.
                </p>
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="dark"
                    className="!py-2"
                    onClick={() => {
                      checkout.setAutoRenew(domain, choice);
                      setManage(false);
                      setSaved(true);
                      setTimeout(() => setSaved(false), 2200);
                    }}
                  >
                    Save renewal setting
                  </Button>
                  <Button variant="ghost" className="!py-2" onClick={() => setManage(false)}>
                    Cancel
                  </Button>
                </div>
              </fieldset>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {saved && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ck-teal">
              <Check className="h-3.5 w-3.5" /> Renewal setting saved.
            </motion.p>
          )}
        </AnimatePresence>
      </Card>
    </motion.article>
  );
}

function PromoBox({ subtotal, applied }: { subtotal: number; applied: string | null }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return setMsg({ ok: false, text: "Enter a promo code." });
    setBusy(true);
    setTimeout(() => {
      const r = checkPromo(code, subtotal);
      setBusy(false);
      if (r.ok) {
        checkout.set({ promo: r.code });
        setMsg({ ok: true, text: `${r.code} applied — you save ${money(r.discount)}.` });
        setCode("");
      } else setMsg({ ok: false, text: r.reason });
    }, 700);
  };

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-base font-bold !text-ck-ink">
        <Tag className="h-4 w-4 text-ck-teal" /> Promo code
      </h2>
      {applied ? (
        <div className="mt-3 flex items-center justify-between rounded-lg bg-ck-lime-soft px-4 py-3 text-sm">
          <span className="flex items-center gap-2 font-semibold text-ck-ink">
            <LimeCheck /> {applied} applied
          </span>
          <button type="button" onClick={() => { checkout.set({ promo: null }); setMsg(null); }} className="text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-ck-ink">
            Remove
          </button>
        </div>
      ) : (
        <form onSubmit={apply} className="mt-3 flex gap-2">
          <Input value={code} onChange={(e) => { setCode(e.target.value); setMsg(null); }} placeholder="Enter code" aria-label="Promo code" invalid={msg?.ok === false} className={clsx("uppercase", msg?.ok === false && "animate-ck-shake")} />
          <Button type="submit" variant="outline" loading={busy} loadingText="Checking" className="shrink-0">
            Apply
          </Button>
        </form>
      )}
      <AnimatePresence mode="wait">
        {msg && (
          <motion.p key={msg.text} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={clsx("mt-2 text-xs font-medium", msg.ok ? "text-ck-teal" : "text-rose-600")}>
            {msg.text}
          </motion.p>
        )}
      </AnimatePresence>
      <p className="mt-3 text-[11px] text-slate-500">Prototype codes: WELCOME10 (valid), SAVE5 (needs $20 subtotal), SPRING25 (expired).</p>
    </Card>
  );
}

function EmptyCart() {
  return (
    <Card className="py-14 text-center">
      <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-ck-lime text-ck-ink">
        <Search className="h-7 w-7" />
      </motion.span>
      <h2 className="mt-5 text-2xl font-extrabold !text-ck-ink">Your cart is empty</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">Search for a name you love and add it to your cart. It only takes a moment.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/domains/search" className="group inline-flex items-center gap-2 rounded-lg bg-ck-teal px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ck-teal-dark hover:shadow-lg">
          Search domains <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <button
          type="button"
          onClick={() => cart.add({ domain: "brightharbor.co.uk", years: 1, total: termTotal(tldFor("brightharbor.co.uk"), 1) })}
          className="inline-flex items-center gap-2 rounded-lg border border-ck-ink px-5 py-3 text-sm font-semibold text-ck-ink transition hover:bg-ck-ink hover:text-white"
        >
          <Plus className="h-4 w-4" /> Add an example domain
        </button>
      </div>
    </Card>
  );
}

export default function CartStep() {
  const items = useCart();
  const [state] = useCheckout();
  const router = useRouter();
  const [openIncluded, setOpenIncluded] = useState(false);
  const [going, setGoing] = useState(false);
  const summary = summarize(items, state);
  const first = items[0]?.domain ?? "yourdomain.com";

  const next = () => {
    setGoing(true);
    router.push("/checkout/registrant");
  };

  return (
    <CheckoutShell
      step={0}
      aside={
        <OrderSummary
          summary={summary}
          count={items.length}
          action={
            <Button block loading={going} loadingText="Loading" disabled={!items.length} onClick={next}>
              Continue to checkout <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          }
        />
      }
    >
      <header>
        <h1 className="text-3xl font-extrabold !text-ck-ink sm:text-4xl">Your cart</h1>
        <p className="mt-2 text-sm text-slate-600">Review your domains, choose a term and add anything else you need.</p>
      </header>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {items.map((i) => (
                <CartItemCard key={i.domain} domain={i.domain} years={i.years} autoRenew={state.autoRenew[i.domain] !== false} />
              ))}
            </AnimatePresence>
          </div>

          <Card className="!border-ck-ink !bg-ck-ink text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-base font-bold !text-white">
                <ShieldCheck className="h-5 w-5 text-ck-lime" /> Included at no additional cost
              </h2>
              <button type="button" onClick={() => setOpenIncluded((o) => !o)} aria-expanded={openIncluded} className="inline-flex items-center gap-1 text-xs font-semibold text-ck-lime hover:underline">
                What&apos;s included <ChevronDown className={clsx("h-3.5 w-3.5 transition-transform", openIncluded && "rotate-180")} />
              </button>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED.map((x, i) => (
                <motion.li
                  key={x.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="group rounded-xl border border-white/10 bg-white/5 p-3 transition hover:-translate-y-0.5 hover:border-ck-lime/50 hover:bg-white/10"
                >
                  <x.icon className="h-5 w-5 text-ck-lime transition-transform group-hover:scale-110" />
                  <p className="mt-2 text-sm font-semibold">{x.t}</p>
                  <p className="text-xs text-white/60">{x.d}</p>
                </motion.li>
              ))}
            </ul>
            <AnimatePresence initial={false}>
              {openIncluded && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {INCLUDED_DETAIL.map((d) => (
                      <li key={d} className="flex gap-2 text-xs text-white/80">
                        <LimeCheck className="!h-4 !w-4" /> {d}
                      </li>
                    ))}
                  </div>
                </motion.ul>
              )}
            </AnimatePresence>
          </Card>

          <Card>
            <h2 className="text-base font-bold !text-ck-ink">Optional services</h2>
            <p className="mt-1 text-xs text-slate-500">Add only what you need. You can also add these later.</p>
            <ul className="mt-4 divide-y divide-ck-line">
              {SERVICES.map((s) => {
                const on = state.services.includes(s.id);
                return (
                  <li key={s.id} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors", on ? "bg-ck-lime text-ck-ink" : "bg-ck-cream text-ck-teal")}>
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1 basis-56">
                      <p className="text-sm font-semibold text-ck-ink">{s.name}</p>
                      <p className="text-xs text-slate-600">{s.text(first)}</p>
                    </div>
                    <p className="text-sm font-semibold text-ck-ink">
                      {money(s.price)}
                      <span className="font-normal text-slate-500">/yr</span>
                    </p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => checkout.toggleService(s.id)}
                      aria-pressed={on}
                      className={clsx(
                        "inline-flex w-24 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition",
                        on ? "border-ck-ink bg-ck-ink text-ck-lime hover:bg-ck-ink/90" : "border-ck-ink/70 text-ck-ink hover:bg-ck-lime hover:border-ck-lime",
                      )}
                    >
                      {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Plus className="h-3.5 w-3.5" />}
                      {on ? "Added" : "Add"}
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </Card>

          <PromoBox subtotal={summary.subtotal} applied={summary.promo} />
        </>
      )}
    </CheckoutShell>
  );
}
