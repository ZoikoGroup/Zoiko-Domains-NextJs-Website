"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
};

export type FormFlowProps = {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  fields: FormField[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  nextAction?: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  notice?: string;
};

/** Reusable interactive form template for Auth, Checkout, and Trust/Support submissions. */
export default function FormFlowPage({
  eyebrow,
  title,
  description,
  crumbs,
  fields,
  submitLabel,
  successTitle,
  successMessage,
  nextAction,
  secondaryLink,
  notice,
}: FormFlowProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero eyebrow={eyebrow} crumbs={crumbs} title={title} description={description} />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-x max-w-2xl">
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-4 text-2xl font-bold text-ink-900">{successTitle}</h2>
              <p className="mt-2 text-sm text-slate-700 sm:text-base">{successMessage}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {nextAction && (
                  <Link
                    href={nextAction.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
                  >
                    {nextAction.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                {secondaryLink && (
                  <Link
                    href={secondaryLink.href}
                    className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-ink-900"
                  >
                    {secondaryLink.label}
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              {notice && (
                <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{notice}</span>
                </div>
              )}

              {fields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-sm font-semibold text-ink-900">
                    {field.label}
                    {field.required && <span className="ml-1 text-rose-500">*</span>}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      rows={4}
                      required={field.required}
                      placeholder={field.placeholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
                    >
                      {(field.options ?? []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type ?? "text"}
                      required={field.required}
                      placeholder={field.placeholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
                    />
                  )}
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  {submitLabel} <ArrowRight className="h-4 w-4" />
                </button>
                {secondaryLink && (
                  <Link href={secondaryLink.href} className="text-sm font-semibold text-slate-600 hover:text-brand-600">
                    {secondaryLink.label}
                  </Link>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
