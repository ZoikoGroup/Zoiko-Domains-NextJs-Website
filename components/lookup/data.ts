export type SyntheticSample = {
  domain: string;
  label: string;
};

export const SYNTHETIC_SAMPLES: SyntheticSample[] = [
  { domain: "example.com", label: "Full record" },
  { domain: "partial-sample.com", label: "Partial" },
  { domain: "redacted-sample.org", label: "Redacted" },
  { domain: "norecord-sample.net", label: "No record" },
  { domain: "status-sample.io", label: "Unknown status" },
  { domain: "bücher-sample.de", label: "IDN" },
  { domain: "lookup-sample.zzz", label: "Unsupported" },
  { domain: "timeout-sample.co", label: "Timeout" },
];

export type StatusCodeDefinition = {
  code: string;
  category: "Set by the registrar" | "Set by the registry" | "Lifecycle state";
  description: string;
};

export const STATUS_CODE_DEFINITIONS: StatusCodeDefinition[] = [
  {
    code: "clientTransferProhibited",
    category: "Set by the registrar",
    description:
      "Transfer restricted by registrar status. This doesn’t mean a transfer is impossible, and we can’t promise an unlock.",
  },
  {
    code: "clientDeleteProhibited",
    category: "Set by the registrar",
    description:
      "Prevents the domain from being deleted while this registrar lock is active. Contact the current registrar to change it.",
  },
  {
    code: "clientUpdateProhibited",
    category: "Set by the registrar",
    description:
      "Blocks updates to domain details, contacts or nameservers at the registrar until the lock is removed.",
  },
  {
    code: "clientHold",
    category: "Set by the registrar",
    description:
      "The domain is not published in DNS by its registrar, so website and email routing stop working until resolved.",
  },
  {
    code: "serverTransferProhibited",
    category: "Set by the registry",
    description:
      "Transfer restricted at the registry level, often due to a registry lock, policy rule or post-registration cooling period.",
  },
  {
    code: "serverDeleteProhibited",
    category: "Set by the registry",
    description:
      "The registry prevents deletion of this domain, commonly used for protected or registry-locked names.",
  },
  {
    code: "serverUpdateProhibited",
    category: "Set by the registry",
    description:
      "Updates to registration data or nameservers are blocked at the registry level until the registry lifts the status.",
  },
  {
    code: "serverHold",
    category: "Set by the registry",
    description:
      "The registry is withholding the domain from DNS delegation, usually due to policy, compliance or billing review.",
  },
  {
    code: "active",
    category: "Lifecycle state",
    description:
      "Normal operational status when no specific restriction codes are applied. The domain resolves if nameservers are configured.",
  },
  {
    code: "pendingTransfer",
    category: "Lifecycle state",
    description:
      "A registrar transfer is currently in progress and waiting for completion or cancellation within the transfer window.",
  },
  {
    code: "redemptionPeriod",
    category: "Lifecycle state",
    description:
      "The domain expired past its renewal grace period and has been removed from DNS; restoration may still be possible through the registrar.",
  },
  {
    code: "pendingDelete",
    category: "Lifecycle state",
    description:
      "The domain has passed redemption and is scheduled for removal from the registry. Release timing is not guaranteed.",
  },
];

const STATUS_MAP = new Map(
  STATUS_CODE_DEFINITIONS.map((item) => [item.code, item])
);

export function explainStatusCode(code: string): {
  code: string;
  category: string;
  meaning: string;
  known: boolean;
} {
  const match = STATUS_MAP.get(code);
  if (match) {
    return {
      code: match.code,
      category: match.category,
      meaning: match.description,
      known: true,
    };
  }
  return {
    code,
    category: "Unrecognized code",
    meaning: "Meaning not available in this tool.",
    known: false,
  };
}

export type FieldState =
  | { state: "supplied"; value: string; source: string }
  | { state: "redacted"; source: string }
  | { state: "not_provided"; source: string };

export type RdapLookupOutcome =
  | {
      kind: "record";
      domain: string;
      asciiDomain?: string;
      rdapSource: string;
      registrar: FieldState;
      ianaId: FieldState;
      registeredAt: FieldState;
      expiresAt: FieldState;
      updatedAt: FieldState;
      statuses: string[];
      nameservers: FieldState;
      dnssec: FieldState;
      note?: string;
    }
  | {
      kind: "no_record";
      domain: string;
      rdapSource: string;
      message: string;
    }
  | {
      kind: "unsupported";
      domain: string;
      message: string;
    }
  | {
      kind: "timeout";
      domain: string;
      rdapSource: string;
      message: string;
    };

const SUPPORTED_TLDS = new Set([
  ".com",
  ".net",
  ".org",
  ".io",
  ".co",
  ".ai",
  ".app",
  ".dev",
  ".de",
  ".uk",
  ".co.uk",
  ".ca",
  ".us",
  ".xyz",
  ".info",
  ".biz",
]);

export function normalizeLookupInput(raw: string):
  | { ok: true; domain: string }
  | { ok: false; error: string } {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

  if (!cleaned) {
    return { ok: false, error: "Enter a domain name such as example.com." };
  }
  if (/\s/.test(cleaned)) {
    return { ok: false, error: "Enter a single domain name without spaces." };
  }
  const dotIndex = cleaned.indexOf(".");
  if (dotIndex <= 0 || dotIndex === cleaned.length - 1) {
    return {
      ok: false,
      error: "Include an extension (for example, example.com).",
    };
  }
  return { ok: true, domain: cleaned };
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

export function runSyntheticRdapLookup(domain: string): RdapLookupOutcome {
  if (domain === "lookup-sample.zzz" || domain.endsWith(".zzz")) {
    return {
      kind: "unsupported",
      domain,
      message:
        "No public RDAP service is configured for this extension in this tool.",
    };
  }

  if (domain === "timeout-sample.co") {
    return {
      kind: "timeout",
      domain,
      rdapSource: "rdap.registry.co (synthetic)",
      message:
        "The RDAP source did not respond in time. Try the lookup again.",
    };
  }

  if (domain === "norecord-sample.net") {
    return {
      kind: "no_record",
      domain,
      rdapSource: "rdap.verisign.com (synthetic)",
      message:
        "No registration record was returned for this domain. A missing record is not an availability check.",
    };
  }

  if (domain === "partial-sample.com") {
    return {
      kind: "record",
      domain,
      rdapSource: "rdap.verisign.com (synthetic)",
      registrar: {
        state: "supplied",
        value: "Example Registrar LLC",
        source: "Registry RDAP",
      },
      ianaId: { state: "not_provided", source: "Registry RDAP" },
      registeredAt: {
        state: "supplied",
        value: "2021-04-12T09:14:22Z (UTC)",
        source: "Registry RDAP",
      },
      expiresAt: { state: "not_provided", source: "Registry RDAP" },
      updatedAt: {
        state: "supplied",
        value: "2026-01-18T14:02:10Z (UTC)",
        source: "Registry RDAP",
      },
      statuses: ["clientTransferProhibited"],
      nameservers: {
        state: "supplied",
        value: "ns1.example-dns.net, ns2.example-dns.net",
        source: "Registry RDAP",
      },
      dnssec: { state: "not_provided", source: "Registry RDAP" },
      note: "Some fields were not included in the source response and are labeled accordingly.",
    };
  }

  if (domain === "redacted-sample.org") {
    return {
      kind: "record",
      domain,
      rdapSource: "rdap.publicinterestregistry.org (synthetic)",
      registrar: {
        state: "supplied",
        value: "Privacy-First Registrar Inc.",
        source: "Registry RDAP",
      },
      ianaId: { state: "supplied", value: "9999", source: "Registry RDAP" },
      registeredAt: {
        state: "supplied",
        value: "2019-09-03T11:30:00Z (UTC)",
        source: "Registry RDAP",
      },
      expiresAt: { state: "redacted", source: "Registry RDAP" },
      updatedAt: { state: "redacted", source: "Registry RDAP" },
      statuses: ["clientTransferProhibited", "clientDeleteProhibited"],
      nameservers: {
        state: "supplied",
        value: "dns1.registrar-dns.org, dns2.registrar-dns.org",
        source: "Registry RDAP",
      },
      dnssec: { state: "supplied", value: "Unsigned", source: "Registry RDAP" },
      note: "Redacted fields are hidden by the source. Personal contact details are never shown.",
    };
  }

  if (domain === "status-sample.io") {
    return {
      kind: "record",
      domain,
      rdapSource: "rdap.nic.io (synthetic)",
      registrar: {
        state: "supplied",
        value: "Developer Domains Ltd.",
        source: "Registry RDAP",
      },
      ianaId: { state: "supplied", value: "4102", source: "Registry RDAP" },
      registeredAt: {
        state: "supplied",
        value: "2022-06-19T16:45:00Z (UTC)",
        source: "Registry RDAP",
      },
      expiresAt: {
        state: "supplied",
        value: "2027-06-19T16:45:00Z (UTC)",
        source: "Registry RDAP",
      },
      updatedAt: {
        state: "supplied",
        value: "2026-02-02T08:12:40Z (UTC)",
        source: "Registry RDAP",
      },
      statuses: ["clientTransferProhibited", "registryCustomHold"],
      nameservers: {
        state: "supplied",
        value: "ns1.status-sample.io, ns2.status-sample.io",
        source: "Registry RDAP",
      },
      dnssec: { state: "supplied", value: "Signed", source: "Registry RDAP" },
    };
  }

  if (domain === "bücher-sample.de" || domain.startsWith("xn--")) {
    return {
      kind: "record",
      domain: "bücher-sample.de",
      asciiDomain: "xn--bcher-sample-ksb.de",
      rdapSource: "rdap.denic.de (synthetic)",
      registrar: {
        state: "supplied",
        value: "DENIC Member Registrar GmbH",
        source: "Registry RDAP",
      },
      ianaId: { state: "not_provided", source: "Registry RDAP" },
      registeredAt: { state: "not_provided", source: "Registry RDAP" },
      expiresAt: { state: "not_provided", source: "Registry RDAP" },
      updatedAt: {
        state: "supplied",
        value: "2025-11-11T10:05:18Z (UTC)",
        source: "Registry RDAP",
      },
      statuses: ["active"],
      nameservers: {
        state: "supplied",
        value: "ns1.de-names.example, ns2.de-names.example",
        source: "Registry RDAP",
      },
      dnssec: { state: "supplied", value: "Unsigned", source: "Registry RDAP" },
    };
  }

  const dot = domain.indexOf(".");
  const tld = dot === -1 ? "" : domain.slice(dot);
  if (!SUPPORTED_TLDS.has(tld)) {
    return {
      kind: "unsupported",
      domain,
      message:
        "No public RDAP service is configured for this extension in this tool.",
    };
  }

  const h = hashStr(domain);
  const isExample = domain === "example.com";

  return {
    kind: "record",
    domain,
    rdapSource: `rdap.${tld.replace(/^\./, "")} (synthetic)`,
    registrar: {
      state: "supplied",
      value: isExample ? "RESERVED-IANA" : "Zoiko Registrar Services Inc.",
      source: "Registry RDAP",
    },
    ianaId: {
      state: "supplied",
      value: isExample ? "376" : String(1200 + (h % 2500)),
      source: "Registry RDAP",
    },
    registeredAt: {
      state: "supplied",
      value: isExample
        ? "1995-08-14T04:00:00Z (UTC)"
        : "2021-03-10T12:15:00Z (UTC)",
      source: "Registry RDAP",
    },
    expiresAt: {
      state: "supplied",
      value: isExample
        ? "2027-08-13T04:00:00Z (UTC)"
        : "2027-03-10T12:15:00Z (UTC)",
      source: "Registry RDAP",
    },
    updatedAt: {
      state: "supplied",
      value: isExample
        ? "2025-08-14T07:01:29Z (UTC)"
        : "2026-01-22T09:42:11Z (UTC)",
      source: "Registry RDAP",
    },
    statuses: isExample
      ? [
          "clientDeleteProhibited",
          "clientTransferProhibited",
          "clientUpdateProhibited",
        ]
      : ["clientTransferProhibited"],
    nameservers: {
      state: "supplied",
      value: isExample
        ? "a.iana-servers.net, b.iana-servers.net"
        : `ns1.zoikodns.net, ns2.zoikodns.net`,
      source: "Registry RDAP",
    },
    dnssec: {
      state: "supplied",
      value: isExample || h % 2 === 0 ? "Signed" : "Unsigned",
      source: "Registry RDAP",
    },
  };
}
