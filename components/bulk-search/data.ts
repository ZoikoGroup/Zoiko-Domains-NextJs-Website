export const MAX_LINES = 100;
export const MAX_CHECKS = 50;
export const MAX_SELECTED_EXTENSIONS = 5;

export type ExtensionOption = {
  tld: string;
  register: number;
  renew: number;
  period: 1 | 2;
  restrictedRule?: string;
};

export const BULK_EXTENSIONS: ExtensionOption[] = [
  { tld: ".com", register: 12.99, renew: 19.99, period: 1 },
  { tld: ".net", register: 14.99, renew: 19.99, period: 1 },
  { tld: ".org", register: 12.99, renew: 19.99, period: 1 },
  { tld: ".co", register: 24.99, renew: 29.99, period: 1 },
  { tld: ".io", register: 39.99, renew: 49.99, period: 1 },
  { tld: ".ai", register: 69.99, renew: 69.99, period: 2 },
  { tld: ".app", register: 14.99, renew: 19.99, period: 1 },
  { tld: ".dev", register: 15.99, renew: 19.99, period: 1 },
  { tld: ".xyz", register: 12.99, renew: 14.99, period: 1 },
  { tld: ".shop", register: 29.99, renew: 34.99, period: 1 },
  { tld: ".store", register: 39.99, renew: 49.99, period: 1 },
  { tld: ".online", register: 29.99, renew: 34.99, period: 1 },
  { tld: ".info", register: 19.99, renew: 24.99, period: 1 },
  { tld: ".biz", register: 16.99, renew: 21.99, period: 1 },
  { tld: ".tech", register: 39.99, renew: 49.99, period: 1 },
  { tld: ".studio", register: 24.99, renew: 29.99, period: 1 },
  { tld: ".design", register: 44.99, renew: 49.99, period: 1 },
  { tld: ".blog", register: 24.99, renew: 29.99, period: 1 },
  { tld: ".me", register: 19.99, renew: 22.99, period: 1 },
  { tld: ".co.uk", register: 9.99, renew: 12.99, period: 1 },
  { tld: ".uk", register: 9.99, renew: 12.99, period: 1 },
  {
    tld: ".us",
    register: 9.99,
    renew: 14.99,
    period: 1,
    restrictedRule: "Requires US nexus eligibility before registration.",
  },
  {
    tld: ".ca",
    register: 14.99,
    renew: 17.99,
    period: 1,
    restrictedRule: "Requires Canadian presence eligibility before registration.",
  },
];

export const EXAMPLE_LIST_TEXT = [
  "brightstudio",
  "northharbor",
  "clearleaf.co",
  "lumenfield.dev",
  "oakandstone",
].join("\n");

export const EXAMPLE_LIST_EXTENSIONS = [".com", ".io"];

export const findBulkExtension = (tld: string) =>
  BULK_EXTENSIONS.find((item) => item.tld === tld);

export const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;

export type LineIssue = {
  lineNumber: number;
  raw: string;
  reason: string;
};

export type BulkCandidate = {
  domain: string;
  label: string;
  tld: string;
  source: "exact" | "bare";
  extensionInfo?: ExtensionOption;
};

export type ParsedBulkInput = {
  totalNonEmptyLines: number;
  truncatedLines: number;
  hasBareNames: boolean;
  bareNamesNeedingExtensions: string[];
  candidates: BulkCandidate[];
  duplicateCount: number;
  truncatedChecks: number;
  issues: LineIssue[];
};

const LABEL_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

function cleanLine(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");
}

export function detectBareNames(rawText: string): boolean {
  const lines = rawText.split(/\r?\n/);
  for (const raw of lines) {
    const cleaned = cleanLine(raw);
    if (!cleaned) continue;
    if (!cleaned.includes(".") && LABEL_REGEX.test(cleaned)) {
      return true;
    }
  }
  return false;
}

export function parseBulkInput(
  rawText: string,
  selectedExtensions: string[]
): ParsedBulkInput {
  const allNonEmpty = rawText
    .split(/\r?\n/)
    .map((line, index) => ({ raw: line.trim(), lineNumber: index + 1 }))
    .filter((entry) => entry.raw.length > 0);

  const truncatedLines = Math.max(0, allNonEmpty.length - MAX_LINES);
  const lines = allNonEmpty.slice(0, MAX_LINES);

  const seen = new Set<string>();
  const candidates: BulkCandidate[] = [];
  const issues: LineIssue[] = [];
  const bareNamesNeedingExtensions: string[] = [];
  let duplicateCount = 0;
  let hasBareNames = false;

  const pushCandidate = (candidate: BulkCandidate) => {
    if (seen.has(candidate.domain)) {
      duplicateCount += 1;
      return;
    }
    seen.add(candidate.domain);
    candidates.push(candidate);
  };

  for (const entry of lines) {
    const cleaned = cleanLine(entry.raw);

    if (/\s/.test(cleaned)) {
      issues.push({
        lineNumber: entry.lineNumber,
        raw: entry.raw,
        reason: "Spaces aren’t allowed inside a domain name.",
      });
      continue;
    }

    const dotIndex = cleaned.indexOf(".");
    if (dotIndex === -1) {
      if (!LABEL_REGEX.test(cleaned)) {
        issues.push({
          lineNumber: entry.lineNumber,
          raw: entry.raw,
          reason:
            "Use letters, numbers and hyphens only (no hyphen at the start or end).",
        });
        continue;
      }

      hasBareNames = true;
      if (selectedExtensions.length === 0) {
        bareNamesNeedingExtensions.push(cleaned);
        continue;
      }

      for (const tld of selectedExtensions) {
        pushCandidate({
          domain: `${cleaned}${tld}`,
          label: cleaned,
          tld,
          source: "bare",
          extensionInfo: findBulkExtension(tld),
        });
      }
      continue;
    }

    const label = cleaned.slice(0, dotIndex);
    const tld = cleaned.slice(dotIndex);

    if (!LABEL_REGEX.test(label) || !/^\.[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(tld)) {
      issues.push({
        lineNumber: entry.lineNumber,
        raw: entry.raw,
        reason: "Enter a valid domain name such as example.com.",
      });
      continue;
    }

    pushCandidate({
      domain: `${label}${tld}`,
      label,
      tld,
      source: "exact",
      extensionInfo: findBulkExtension(tld),
    });
  }

  const truncatedChecks = Math.max(0, candidates.length - MAX_CHECKS);
  const cappedCandidates = candidates.slice(0, MAX_CHECKS);

  return {
    totalNonEmptyLines: allNonEmpty.length,
    truncatedLines,
    hasBareNames,
    bareNamesNeedingExtensions,
    candidates: cappedCandidates,
    duplicateCount,
    truncatedChecks,
    issues,
  };
}

export type BulkCheckStatus =
  | "checking"
  | "available"
  | "taken"
  | "unknown"
  | "unsupported"
  | "cancelled";

function hashDomain(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic prototype check. Swap with a live registrar availability endpoint later.
 */
export function resolveSimulatedAvailability(
  candidate: BulkCandidate,
  attempt = 0
): Exclude<BulkCheckStatus, "checking" | "cancelled"> {
  if (!candidate.extensionInfo) {
    return "unsupported";
  }
  const h = hashDomain(`${candidate.domain}#${attempt}`);
  if (attempt === 0 && h % 9 === 0) {
    return "unknown";
  }
  if (h % 4 === 0) {
    return "taken";
  }
  return "available";
}
