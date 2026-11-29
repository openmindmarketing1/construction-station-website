// Business hours from the OMM platform's public feed — the one place the
// owner edits them (OMM → Settings → Business Hours). Replaces the typed-in
// HOURS list and the three hand-written openingHoursSpecification blocks,
// which said Mon–Thu 7–5 / Sat 10–2 long after the stored hours changed.
// Contract: OMM docs/playbooks/website-build-standard.md, "Business hours".
//
// Fetched on the server (revalidate 300s) so the hours and the JSON-LD are
// in the HTML. Fails soft: a non-200, a network error or a malformed body
// returns the last good response this server instance saw, else the dated
// snapshot below (a copy of the real feed, never the old typed-in hours), so
// the build never breaks and the hours block is never empty.
//
// One deliberate exception: `confirmed: false` is a valid answer, not a
// failure. It means the business has not confirmed its hours, and the
// playbook says to show NO hours and print no hours structured data.

import { CS } from "@/lib/constants";

const FEED_URL = `https://www.openmindmarketing.ai/api/public/business-hours?business_id=${CS.businessId}&days=90`;

export interface OpeningHoursSpec {
  "@type": "OpeningHoursSpecification";
  dayOfWeek?: string | string[];
  opens: string;
  closes: string;
  validFrom?: string;
  validThrough?: string;
}

export interface BusinessHours {
  confirmed: boolean;
  /** Visible hours, e.g. "Monday – Friday: 7 AM – 4 PM". Empty when unconfirmed. */
  lines: string[];
  /** Null when unconfirmed. */
  schema: {
    openingHoursSpecification: OpeningHoursSpec[];
    specialOpeningHoursSpecification: OpeningHoursSpec[];
  } | null;
}

/** Last good feed response (2026-11-28). Holidays left out: their dates go stale. */
export const HOURS_SNAPSHOT: BusinessHours = {
  confirmed: true,
  lines: ["Monday – Friday: 7 AM – 4 PM", "Saturday: By appointment", "Sunday: Closed"],
  schema: {
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "00:00",
        closes: "00:00",
      },
    ],
    specialOpeningHoursSpecification: [],
  },
};

const DAYS = new Set(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
const TIME = /^\d{2}:\d{2}(:\d{2})?$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** One spec, copying only known keys. Regular specs need days; special ones need dates. */
function parseSpec(raw: unknown, kind: "regular" | "special"): OpeningHoursSpec | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as Record<string, unknown>;
  if (s["@type"] !== "OpeningHoursSpecification") return null;
  if (typeof s.opens !== "string" || !TIME.test(s.opens)) return null;
  if (typeof s.closes !== "string" || !TIME.test(s.closes)) return null;
  const spec: OpeningHoursSpec = { "@type": "OpeningHoursSpecification", opens: s.opens, closes: s.closes };
  if (kind === "regular") {
    const days = typeof s.dayOfWeek === "string" ? [s.dayOfWeek] : s.dayOfWeek;
    if (!Array.isArray(days) || days.length === 0) return null;
    if (!days.every((d) => typeof d === "string" && DAYS.has(d))) return null;
    spec.dayOfWeek = s.dayOfWeek as string | string[];
  } else {
    if (typeof s.validFrom !== "string" || !DATE.test(s.validFrom)) return null;
    if (typeof s.validThrough !== "string" || !DATE.test(s.validThrough)) return null;
    spec.validFrom = s.validFrom;
    spec.validThrough = s.validThrough;
  }
  return spec;
}

function parseSpecs(raw: unknown, kind: "regular" | "special"): OpeningHoursSpec[] | null {
  if (!Array.isArray(raw)) return null;
  const specs = raw.map((r) => parseSpec(r, kind));
  return specs.every((s): s is OpeningHoursSpec => s !== null) ? specs : null;
}

/** Strict shape check of the feed body. Null = malformed (caller falls back). */
export function parseBusinessHours(json: unknown): BusinessHours | null {
  if (!json || typeof json !== "object") return null;
  const body = json as Record<string, unknown>;
  if (body.confirmed === false) return { confirmed: false, lines: [], schema: null };
  if (body.confirmed !== true) return null;

  const lines = body.regular_lines;
  if (!Array.isArray(lines) || lines.length === 0) return null;
  if (!lines.every((l) => typeof l === "string" && l.trim() !== "")) return null;

  if (!body.schema || typeof body.schema !== "object") return null;
  const schema = body.schema as Record<string, unknown>;
  const regular = parseSpecs(schema.openingHoursSpecification, "regular");
  if (!regular || regular.length === 0) return null;
  const special =
    schema.specialOpeningHoursSpecification == null
      ? []
      : parseSpecs(schema.specialOpeningHoursSpecification, "special");
  if (!special) return null;

  return {
    confirmed: true,
    lines: lines as string[],
    schema: { openingHoursSpecification: regular, specialOpeningHoursSpecification: special },
  };
}

/** "Monday – Friday: 7 AM – 4 PM" → { day: "Monday – Friday", time: "7 AM – 4 PM" }. */
export function splitHoursLine(line: string): { day: string; time: string } {
  const i = line.indexOf(": ");
  return i === -1 ? { day: line, time: "" } : { day: line.slice(0, i), time: line.slice(i + 2) };
}

/** Spread into the one LocalBusiness node. Nothing when unconfirmed; no empty special list. */
export function hoursSchema(hours: BusinessHours): {
  openingHoursSpecification?: OpeningHoursSpec[];
  specialOpeningHoursSpecification?: OpeningHoursSpec[];
} {
  if (!hours.schema) return {};
  const { openingHoursSpecification, specialOpeningHoursSpecification } = hours.schema;
  return {
    openingHoursSpecification,
    ...(specialOpeningHoursSpecification.length ? { specialOpeningHoursSpecification } : {}),
  };
}

let lastGood: BusinessHours | null = null;

export async function getBusinessHours(): Promise<BusinessHours> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 300 } });
    if (!res.ok) {
      console.warn(`[omm-hours] feed returned ${res.status} — using ${lastGood ? "last good" : "snapshot"} hours.`);
      return lastGood ?? HOURS_SNAPSHOT;
    }
    const hours = parseBusinessHours(await res.json());
    if (!hours) {
      console.warn(`[omm-hours] malformed feed body — using ${lastGood ? "last good" : "snapshot"} hours.`);
      return lastGood ?? HOURS_SNAPSHOT;
    }
    lastGood = hours;
    return hours;
  } catch (err) {
    console.warn(`[omm-hours] feed fetch threw — using ${lastGood ? "last good" : "snapshot"} hours:`, err);
    return lastGood ?? HOURS_SNAPSHOT;
  }
}
