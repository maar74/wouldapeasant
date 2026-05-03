const MAX_LEN = 120;
const REFUSAL = "The village scribe refuses to record this one.";

export function normalizeInput(raw: string): string {
  return raw
    .normalize("NFKC")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateForConsult(normalized: string): string {
  if (normalized.length <= MAX_LEN) return normalized;
  return `${normalized.slice(0, MAX_LEN - 1).trimEnd()}…`;
}

const KNOWN_TERMS: Record<string, string> = {
  wifi: "Wi‑Fi",
  "wi-fi": "Wi‑Fi",
  uber: "Uber",
  "uber eats": "Uber Eats",
  tiktok: "TikTok",
  email: "Email",
  "e-mail": "Email",
  powerpoint: "PowerPoint",
  bitcoin: "Bitcoin",
  ethereum: "Ethereum",
  cryptocurrency: "Cryptocurrency",
  airpods: "AirPods",
  linkedin: "LinkedIn",
  netflix: "Netflix",
  dishwasher: "Dishwasher",
  algorithm: "Algorithm",
};

/** Stable, screenshot-friendly casing for whichever concept was typed. */
export function displayPhrase(trimmedNormalized: string): string {
  const body = truncateForConsult(trimmedNormalized);
  const endsEllipsis = body.endsWith("…");
  const core = endsEllipsis ? body.slice(0, -1).trimEnd() : body;
  const key = core.toLowerCase();
  const mapped = KNOWN_TERMS[key];
  const labeled = mapped ?? key.replace(/\b([a-z])/g, (_, c: string) => c.toUpperCase());
  return endsEllipsis ? `${labeled}…` : labeled;
}

export function isSafeForConsult(normalizedLower: string): boolean {
  if (!normalizedLower) return false;

  if (/<script|javascript:/i.test(normalizedLower)) return false;

  const extremism =
    /\b(hitler|nazi|neonazi|genocide|terrorist\b|death\s+to|ethnic\s+cleans)\b/;
  if (extremism.test(normalizedLower)) return false;

  const severeProfanity =
    /\b(c[o0]+n+t+|n[i1][gk]{2,}[e3]?r|c[o0]{2}n|f+[u*]+ck(?:er|ers|ed|ing|s)?|motherf|cuml|creampie|gangbang|r[a@]pe\b)\b/;
  if (severeProfanity.test(normalizedLower)) return false;

  const violence =
    /\b(behead|necroph|school\s+shoot)\b/;
  if (violence.test(normalizedLower)) return false;

  const repeatedCharSpam = /^(.)\1{25,}$/i;
  if (repeatedCharSpam.test(normalizedLower)) return false;

  return true;
}

export const refusalCopy = REFUSAL;
