"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { parseQuery, type ParsedQuery } from "./data";
import SearchHero from "./SearchHero";
import SearchStepper from "./SearchStepper";
import ResultsView from "./ResultsView";
import EmptyState from "./EmptyState";

type Active = Extract<ParsedQuery, { ok: true }>;

const toActive = (q: string): Active | null => {
  const p = parseQuery(q);
  return p.ok ? p : null;
};

/**
 * Client root of /domain-search.
 * - With ?q=… (e.g. from the home hero) it shows results straight away.
 * - Without it, it shows the "Try a name" empty state.
 * - ?tld=.com (from extension links) pre-fills the box with that ending.
 */
export default function SearchExperience({ initialQuery, initialTld }: { initialQuery: string; initialTld?: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState(initialQuery || initialTld || "");
  const [active, setActive] = useState<Active | null>(() => toActive(initialQuery));
  const [error, setError] = useState<string | null>(null);

  // Keep in sync when the URL query changes (e.g. a new search from the header or home page).
  useEffect(() => {
    if (!initialQuery) return;
    setDraft(initialQuery);
    setActive(toActive(initialQuery));
    setError(null);
  }, [initialQuery]);

  // Extension links land here with an ending pre-filled: put the caret before it.
  useEffect(() => {
    if (initialQuery || !initialTld) return;
    const el = inputRef.current;
    el?.focus({ preventScroll: true });
    el?.setSelectionRange(0, 0);
  }, [initialQuery, initialTld]);

  const showResults = (next: Active) => {
    setActive(next);
    setError(null);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const submit = () => {
    const parsed = parseQuery(draft);
    if (!parsed.ok) {
      setError(parsed.error);
      inputRef.current?.focus();
      return;
    }
    router.replace(`/domains/search?q=${encodeURIComponent(draft.trim())}`, { scroll: false });
    showResults(parsed);
  };

  const tryExample = (q: string) => {
    setDraft(q);
    const parsed = toActive(q);
    if (parsed) showResults(parsed);
  };

  const pickTld = (tld: string) => {
    const name = draft.trim().split(".")[0];
    if (name) {
      const q = name + tld;
      setDraft(q);
      const parsed = toActive(q);
      if (parsed) return showResults(parsed);
    }
    // No name yet: pre-fill the ending and put the caret before it.
    setDraft(tld);
    const el = inputRef.current;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      el?.focus({ preventScroll: true });
      el?.setSelectionRange(0, 0);
    }, 350);
  };

  const editSearch = () => {
    const el = inputRef.current;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      el?.focus({ preventScroll: true });
      el?.select();
    }, 350);
  };

  return (
    <>
      <SearchHero
        value={draft}
        onChange={(v) => {
          setDraft(v);
          if (error) setError(null);
        }}
        onSubmit={submit}
        error={error}
        inputRef={inputRef}
      />
      <SearchStepper current={active ? 1 : 0} />
      <div ref={resultsRef} className="scroll-mt-20">
        {active ? (
          <ResultsView key={active.name + active.tld.tld} name={active.name} tld={active.tld} requestedTld={active.requestedTld} onEditSearch={editSearch} />
        ) : (
          <EmptyState onTryExample={tryExample} onPickTld={pickTld} />
        )}
      </div>
    </>
  );
}

/** Reads query params on the client for static-export builds. */
export function SearchExperienceFromUrl() {
  const sp = useSearchParams();
  const q = (sp.get("q") ?? "").trim();
  const tld = (sp.get("tld") ?? "").trim();
  return (
    <SearchExperience
      key={`${q}|${tld}`}
      initialQuery={q}
      initialTld={tld.startsWith(".") ? tld : undefined}
    />
  );
}
