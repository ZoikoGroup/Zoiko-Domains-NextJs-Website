export type ExtensionOption = {
  value: string;
  label: string;
};

export const EXTENSION_OPTIONS: ExtensionOption[] = [
  { value: "any", label: "Any supported extension" },
  { value: ".com", label: ".com" },
  { value: ".co", label: ".co" },
  { value: ".io", label: ".io" },
  { value: ".ai", label: ".ai" },
  { value: ".net", label: ".net" },
  { value: ".org", label: ".org" },
  { value: ".app", label: ".app" },
  { value: ".xyz", label: ".xyz" },
  { value: ".co.uk", label: ".co.uk" },
];

export type StyleOption = {
  value: "any" | "seed" | "combined" | "extension";
  label: string;
};

export const STYLE_OPTIONS: StyleOption[] = [
  { value: "any", label: "Any style" },
  { value: "seed", label: "Seed variant" },
  { value: "combined", label: "Combined words" },
  { value: "extension", label: "Extension variant" },
];

export type SortOption = {
  value: "recommended" | "shortest" | "alphabetical";
  label: string;
};

export const SORT_OPTIONS: SortOption[] = [
  { value: "recommended", label: "Recommended" },
  { value: "shortest", label: "Shortest first" },
  { value: "alphabetical", label: "Alphabetical (A–Z)" },
];

export const PRESET_EXAMPLES = ["bright studio", "fresh bakes", "north trail"] as const;

export type IdeaRule = "Seed variant" | "Combined words" | "Extension variant";

export type GeneratedIdea = {
  domain: string;
  label: string;
  tld: string;
  rule: IdeaRule;
  reason: string;
};

const EXTRA_EXTENSIONS = [".co", ".io", ".net", ".org", ".ai", ".app", ".xyz", ".co.uk"];

const COMBINED_RECIPES: { kind: "prefix" | "suffix"; word: string; preferredTld?: string }[] = [
  { kind: "suffix", word: "hq" },
  { kind: "prefix", word: "get" },
  { kind: "suffix", word: "studio", preferredTld: ".co" },
  { kind: "prefix", word: "my" },
  { kind: "suffix", word: "lab" },
  { kind: "prefix", word: "hello", preferredTld: ".co" },
  { kind: "suffix", word: "works" },
  { kind: "prefix", word: "try" },
  { kind: "suffix", word: "hub" },
  { kind: "prefix", word: "use" },
  { kind: "suffix", word: "co", preferredTld: ".io" },
  { kind: "suffix", word: "team" },
  { kind: "prefix", word: "the" },
  { kind: "suffix", word: "app", preferredTld: ".co" },
  { kind: "suffix", word: "labs", preferredTld: ".io" },
  { kind: "prefix", word: "meet" },
  { kind: "suffix", word: "group" },
  { kind: "suffix", word: "online" },
  { kind: "prefix", word: "go" },
  { kind: "suffix", word: "space" },
  { kind: "prefix", word: "hey" },
  { kind: "suffix", word: "base" },
  { kind: "prefix", word: "our" },
  { kind: "suffix", word: "now" },
];

function sanitizeTokens(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

/**
 * Generates up to 24 domain name ideas from user keywords using three transparent,
 * deterministic rules: Seed variant, Combined words, and Extension variant.
 * Ideas are not checked for availability until searched in Domain Search.
 */
export function generateNameIdeas(
  rawInput: string,
  extensionPref: string,
  stylePref: StyleOption["value"],
): { ok: true; keyword: string; ideas: GeneratedIdea[] } | { ok: false; error: string } {
  const tokens = sanitizeTokens(rawInput);
  if (tokens.length === 0) {
    return { ok: false, error: "Enter one or more words using letters or numbers." };
  }

  const joined = tokens.join("");
  const hyphenated = tokens.length > 1 ? tokens.join("-") : null;
  const reversed = tokens.length > 1 ? [...tokens].reverse().join("") : null;
  const primaryTld = extensionPref === "any" ? ".com" : extensionPref;

  const ideas: GeneratedIdea[] = [];
  const seen = new Set<string>();

  const pushIdea = (label: string, tld: string, rule: IdeaRule, reason: string) => {
    const cleanLabel = label.replace(/^-+|-+$/g, "").slice(0, 63);
    if (!cleanLabel) return;
    const domain = `${cleanLabel}${tld}`;
    if (seen.has(domain)) return;
    seen.add(domain);
    ideas.push({ domain, label: cleanLabel, tld, rule, reason });
  };

  if (stylePref === "any") {
    pushIdea(joined, primaryTld, "Seed variant", "Your words joined together");

    for (const ext of EXTRA_EXTENSIONS.filter((t) => t !== primaryTld).slice(0, 3)) {
      pushIdea(joined, ext, "Extension variant", `Same name with ${ext}`);
    }

    for (const recipe of COMBINED_RECIPES) {
      if (ideas.length >= 24) break;
      if (tokens.includes(recipe.word)) continue;
      const tld = extensionPref === "any" ? (recipe.preferredTld ?? primaryTld) : extensionPref;
      const label = recipe.kind === "prefix" ? `${recipe.word}${joined}` : `${joined}${recipe.word}`;
      const reason =
        recipe.kind === "prefix"
          ? `“${recipe.word}” added before your words`
          : `“${recipe.word}” added after your words`;
      pushIdea(label, tld, "Combined words", reason);
    }

    if (ideas.length < 24 && hyphenated) {
      pushIdea(hyphenated, primaryTld, "Seed variant", "Your words with hyphens");
    }
    if (ideas.length < 24 && reversed) {
      pushIdea(reversed, primaryTld, "Seed variant", "Your words reordered");
    }
    for (const ext of EXTRA_EXTENSIONS.filter((t) => t !== primaryTld).slice(3)) {
      if (ideas.length >= 24) break;
      pushIdea(joined, ext, "Extension variant", `Same name with ${ext}`);
    }
  } else if (stylePref === "seed") {
    pushIdea(joined, primaryTld, "Seed variant", "Your words joined together");
    if (hyphenated) {
      pushIdea(hyphenated, primaryTld, "Seed variant", "Your words with hyphens");
    }
    if (reversed) {
      pushIdea(reversed, primaryTld, "Seed variant", "Your words reordered");
    }
    if (extensionPref === "any") {
      for (const ext of EXTRA_EXTENSIONS) {
        if (ideas.length >= 24) break;
        pushIdea(joined, ext, "Seed variant", `Your words joined together on ${ext}`);
        if (hyphenated && ideas.length < 24) {
          pushIdea(hyphenated, ext, "Seed variant", `Your words with hyphens on ${ext}`);
        }
      }
    }
  } else if (stylePref === "combined") {
    for (const recipe of COMBINED_RECIPES) {
      if (ideas.length >= 24) break;
      if (tokens.includes(recipe.word)) continue;
      const tld = extensionPref === "any" ? (recipe.preferredTld ?? primaryTld) : extensionPref;
      const label = recipe.kind === "prefix" ? `${recipe.word}${joined}` : `${joined}${recipe.word}`;
      const reason =
        recipe.kind === "prefix"
          ? `“${recipe.word}” added before your words`
          : `“${recipe.word}” added after your words`;
      pushIdea(label, tld, "Combined words", reason);
    }
  } else {
    const allExts = [".com", ...EXTRA_EXTENSIONS];
    for (const ext of allExts) {
      pushIdea(joined, ext, "Extension variant", `Same name with ${ext}`);
    }
    if (hyphenated) {
      for (const ext of allExts) {
        if (ideas.length >= 24) break;
        pushIdea(hyphenated, ext, "Extension variant", `Hyphenated name with ${ext}`);
      }
    }
  }

  return {
    ok: true,
    keyword: tokens.join(" "),
    ideas: ideas.slice(0, 24),
  };
}

export function sortIdeas(ideas: GeneratedIdea[], sort: SortOption["value"]): GeneratedIdea[] {
  if (sort === "recommended") return ideas;
  const copy = [...ideas];
  if (sort === "shortest") {
    return copy.sort((a, b) => a.domain.length - b.domain.length || a.domain.localeCompare(b.domain));
  }
  return copy.sort((a, b) => a.domain.localeCompare(b.domain));
}
