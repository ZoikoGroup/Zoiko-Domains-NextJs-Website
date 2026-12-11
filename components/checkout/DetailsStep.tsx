"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, EyeOff, Receipt, RefreshCw, UserRound } from "lucide-react";
import clsx from "clsx";
import { useCart } from "@/lib/cart";
import { EMPTY_REGISTRANT, checkout, useCheckout, type Billing, type Registrant } from "@/lib/checkout";
import CheckoutShell, { OrderSummary } from "./CheckoutShell";
import { Button, Card, Checkbox, Field, Input, Select, StepSkeleton, Toggle } from "./ui";
import { COUNTRIES, money, renewalDate, summarize, tldFor } from "./pricing";
import { useStepGuard } from "./useStepGuard";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REG_TYPES = ["Individual", "UK Limited Company", "UK Sole Trader", "UK Partnership", "Non-UK Individual", "Non-UK Company", "Other organisation"];

function SectionTitle({ icon: Icon, title, text }: { icon: typeof UserRound; title: string; text?: string }) {
  return (
    <div className="mb-5 flex gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ck-lime text-ck-ink">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div>
        <h2 className="text-lg font-bold !text-ck-ink">{title}</h2>
        {text && <p className="text-xs text-slate-600">{text}</p>}
      </div>
    </div>
  );
}

export default function DetailsStep() {
  const router = useRouter();
  const items = useCart();
  const [state, ready] = useCheckout();
  const ok = useStepGuard(["cart"]);

  const [r, setR] = useState<Registrant>(EMPTY_REGISTRANT);
  const [b, setB] = useState<Billing>(state.billing);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const needsType = items.some((i) => i.domain.endsWith(".uk"));

  // Prefill once saved progress has loaded.
  useEffect(() => {
    if (!ready) return;
    setR(state.registrant ?? EMPTY_REGISTRANT);
    setB(state.billing);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const setField = (k: keyof Registrant) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setR((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
  };
  const setBill = (k: keyof Billing) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setB((p) => ({ ...p, [k]: e.target.value }));
    if (errors[`b_${k}`]) setErrors((p) => ({ ...p, [`b_${k}`]: "" }));
  };

  // Live tax preview as the billing country changes.
  const preview = summarize(items, { ...state, registrant: r, billing: b }, true);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (needsType && !r.type) err.type = "Choose a registrant type (required for .uk).";
    if (!r.firstName.trim()) err.firstName = "Enter a first name.";
    if (!r.lastName.trim()) err.lastName = "Enter a last name.";
    if (!EMAIL_RE.test(r.email.trim())) err.email = "Enter a valid email address.";
    if (r.phone.replace(/\D/g, "").length < 7) err.phone = "Enter a phone number with country code.";
    if (!r.address1.trim()) err.address1 = "Enter the first line of the address.";
    if (!r.city.trim()) err.city = "Enter a town or city.";
    if (!r.postcode.trim()) err.postcode = "Enter a postcode.";
    if (!b.sameAsRegistrant) {
      if (!b.address1.trim()) err.b_address1 = "Enter the billing address.";
      if (!b.city.trim()) err.b_city = "Enter a town or city.";
      if (!b.postcode.trim()) err.b_postcode = "Enter a postcode.";
    }
    setErrors(err);
    if (Object.keys(err).length) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setBusy(true);
    checkout.set({ registrant: r, billing: b });
    setTimeout(() => router.push("/checkout/payment"), 600);
  };

  const input = (k: keyof Registrant, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, className?: string) => (
    <Field label={label} error={errors[k]} className={className}>
      {(id, d) => <Input id={id} aria-describedby={d} value={r[k]} onChange={setField(k)} invalid={!!errors[k]} className={clsx(errors[k] && "animate-ck-shake")} {...props} />}
    </Field>
  );

  return (
    <CheckoutShell step={1} aside={ok && <OrderSummary summary={preview} count={items.length} editCart />}>
      {!ok ? (
        <StepSkeleton />
      ) : (
        <form onSubmit={submit} noValidate className="space-y-6">
          <Link href="/checkout" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ck-ink hover:text-ck-teal">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back
          </Link>
          <header>
            <h1 className="text-3xl font-extrabold !text-ck-ink sm:text-4xl">Registrant &amp; billing details</h1>
            <p className="mt-2 text-sm text-slate-600">
              The registrant is the legal owner of the domain. We'll send your receipt to the email below.
            </p>
          </header>

          <Card>
            <SectionTitle icon={UserRound} title="Registrant contact" text="Registries require accurate contact details. Fields are required unless marked optional." />
            <div className="grid gap-4 sm:grid-cols-2">
              {needsType && (
                <Field label="Registrant type" error={errors.type} hint="Required by Nominet for .uk domains." className="sm:col-span-2">
                  {(id, d) => (
                    <Select id={id} aria-describedby={d} value={r.type} onChange={setField("type")} invalid={!!errors.type}>
                      <option value="">Select a type</option>
                      {REG_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </Select>
                  )}
                </Field>
              )}
              {input("firstName", "First name", { autoComplete: "given-name" })}
              {input("lastName", "Last name", { autoComplete: "family-name" })}
              {input("org", "Organization (optional)", { autoComplete: "organization" }, "sm:col-span-2")}
              {input("email", "Email", { type: "email", autoComplete: "email" })}
              {input("phone", "Phone", { type: "tel", autoComplete: "tel", placeholder: "+44 20 7946 0000" })}
              <Field label="Country" className="sm:col-span-2">
                {(id) => (
                  <Select id={id} value={r.country} onChange={setField("country")} autoComplete="country-name">
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                )}
              </Field>
              {input("address1", "Address line 1", { autoComplete: "address-line1" }, "sm:col-span-2")}
              {input("address2", "Address line 2 (optional)", { autoComplete: "address-line2" }, "sm:col-span-2")}
              {input("city", "Town / city", { autoComplete: "address-level2" })}
              {input("postcode", "Postcode", { autoComplete: "postal-code" })}
            </div>
            <p className="mt-5 flex gap-2 rounded-lg bg-ck-cream px-3 py-2.5 text-xs text-slate-700">
              <EyeOff className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ck-teal" /> Registration-data privacy is on: these details are kept out of public lookups where the registry allows it.
            </p>
          </Card>

          <Card>
            <SectionTitle icon={Receipt} title="Billing" text="Used for your receipt and to work out tax." />
            <Checkbox id="same-bill" checked={b.sameAsRegistrant} onChange={(v) => setB((p) => ({ ...p, sameAsRegistrant: v }))}>
              Billing address is the same as the registrant
            </Checkbox>
            <AnimatePresence initial={false}>
              {!b.sameAsRegistrant && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="grid gap-4 pt-5 sm:grid-cols-2">
                    <Field label="Billing country" className="sm:col-span-2">
                      {(id) => (
                        <Select id={id} value={b.country} onChange={setBill("country")}>
                          {COUNTRIES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </Select>
                      )}
                    </Field>
                    <Field label="Address line 1" error={errors.b_address1} className="sm:col-span-2">
                      {(id, d) => <Input id={id} aria-describedby={d} value={b.address1} onChange={setBill("address1")} invalid={!!errors.b_address1} autoComplete="billing address-line1" />}
                    </Field>
                    <Field label="Town / city" error={errors.b_city}>
                      {(id, d) => <Input id={id} aria-describedby={d} value={b.city} onChange={setBill("city")} invalid={!!errors.b_city} autoComplete="billing address-level2" />}
                    </Field>
                    <Field label="Postcode" error={errors.b_postcode}>
                      {(id, d) => <Input id={id} aria-describedby={d} value={b.postcode} onChange={setBill("postcode")} invalid={!!errors.b_postcode} autoComplete="billing postal-code" />}
                    </Field>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <motion.p key={preview.taxLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-xs text-slate-600">
              Tax: <strong className="text-ck-ink">{preview.taxLabel}</strong>
            </motion.p>
          </Card>

          <Card>
            <SectionTitle icon={RefreshCw} title="Renewal preferences" text="Keep auto-renew on so you never lose a domain by accident." />
            <ul className="divide-y divide-ck-line">
              {items.map((i) => {
                const t = tldFor(i.domain);
                const on = state.autoRenew[i.domain] !== false;
                return (
                  <li key={i.domain} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-sm font-bold text-ck-ink">{i.domain}</p>
                      <p className="text-xs text-slate-600">
                        {on ? `Renews ${renewalDate(i.years)} at ${money(t.renew)}/${t.period === 1 ? "year" : `${t.period} years`}` : `Expires ${renewalDate(i.years)} — we'll remind you first`}
                      </p>
                    </div>
                    <span className={clsx("text-xs font-semibold", on ? "text-ck-teal" : "text-slate-500")}>{on ? "Auto-renew on" : "Off"}</span>
                    <Toggle on={on} onChange={(v) => checkout.setAutoRenew(i.domain, v)} label={`Auto-renew ${i.domain}`} />
                  </li>
                );
              })}
            </ul>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" loading={busy} loadingText="Saving details" className="w-full sm:w-auto">
              Continue to payment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </form>
      )}
    </CheckoutShell>
  );
}
