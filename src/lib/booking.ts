// Construction Station's online booking page — OMM's native scheduler,
// white-labelled for CS (business 1, business_slug
// construction-station-flooring-and-design). Every Book / Schedule button on
// the site points here (BookingLink); Calendly is no longer used.
//
// Hardcoded on purpose, like the pixel ids in layout.tsx: an unset
// NEXT_PUBLIC_ var would silently break every Book button on deploy.
//
// TODO: switch to "https://book.constructionstation.com/" once OMM lists that
// host with linksLive: true (OMM src/lib/scheduler/booking-hosts.mjs) and its
// DNS + Vercel domain exist. The /book/<slug> address keeps working after that.
export const BOOKING_URL =
  "https://www.openmindmarketing.ai/book/construction-station-flooring-and-design";

/**
 * The appointment type a Book button preselects, by OMM type-name slug (OMM
 * src/lib/scheduler/page-type.ts). CS's types: "In Home Consultation",
 * "Phone Consultation", "In Office Visit". Every Calendly event the site
 * linked to was an in-home consultation except /remodeling's 30-minute call,
 * so in-home is the default and /remodeling asks for the phone type. A
 * renamed type selects nothing (the visitor picks) — keep these in step.
 */
export const IN_HOME_TYPE = "in-home-consultation";
export const PHONE_TYPE = "phone-consultation";

/** The booking page's "What's your project?" presets (OMM attribution.ts). */
export type BookingProject = "kitchen" | "bathroom" | "adu" | "flooring" | "other";

type Touch = Record<string, unknown>;

/** origin + path of the page (no query, no hash) — OMM's bookedFromUrl. */
function pageAddress(href: string | undefined): string | undefined {
  if (!href) return undefined;
  try {
    const u = new URL(href);
    return `${u.origin}${u.pathname}`.slice(0, 300);
  } catch {
    return undefined;
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CLICK_KEYS = ["gclid", "gbraid", "wbraid"] as const;

const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, 500) : undefined;

/**
 * The booking URL with this visitor's attribution, mirroring OMM's
 * bookingUrlWithAttribution (src/lib/scheduler/attribution.ts) — the booking
 * page reads exactly these params and stores them on the lead:
 *   utm_* (this page view's, else the first touch's); the credited Google
 *   click (last click if it has a Google id, else the first touch's) as
 *   gclid / gbraid / wbraid + click_at; fbclid; lp; project; type; and
 *   from — this page's address (origin + path), so the booking records the
 *   page whose Book button was used (OMM appointment_bookings.booked_from).
 * `lander` is deliberately not sent: OMM only accepts its own ad landers
 * there and stamps their campaign name on the lead.
 * Returns `baseUrl` unchanged if it doesn't parse (never break the button).
 */
export function bookingUrlWithAttribution(
  baseUrl: string,
  a: { firstTouch: Touch | null; pageParams: URLSearchParams; project?: BookingProject; type?: string; pageHref?: string }
): string {
  let u: URL;
  try {
    u = new URL(baseUrl);
  } catch {
    return baseUrl;
  }
  const set = (k: string, v: unknown) => {
    const s = str(v);
    if (s) u.searchParams.set(k, s);
  };
  const ft = a.firstTouch;
  const lc = (ft?.last_click ?? null) as Touch | null;

  const pageHasUtm = UTM_KEYS.some((k) => a.pageParams.get(k));
  for (const k of UTM_KEYS) set(k, pageHasUtm ? a.pageParams.get(k) : ft?.[k]);

  const credited: Touch | null =
    lc && (lc.gclid || lc.gbraid || lc.wbraid)
      ? lc
      : ft && (ft.gclid || ft.gbraid || ft.wbraid)
        ? { gclid: ft.gclid, gbraid: ft.gbraid, wbraid: ft.wbraid, landing_page: ft.landing_page, at: ft.first_seen_at }
        : null;
  if (credited) {
    for (const k of CLICK_KEYS) set(k, credited[k]);
    set("click_at", credited.at);
  }
  set("fbclid", lc?.fbclid ?? ft?.fbclid);
  set("lp", credited?.landing_page ?? lc?.landing_page ?? ft?.landing_page);
  set("project", a.project);
  set("type", a.type);
  set("from", pageAddress(a.pageHref));
  return u.toString();
}
