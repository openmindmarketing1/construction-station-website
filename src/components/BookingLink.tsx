"use client";

import { useEffect, useState, type AnchorHTMLAttributes } from "react";
import { BOOKING_URL, IN_HOME_TYPE, bookingUrlWithAttribution, type BookingProject } from "@/lib/booking";
import { readFirstTouch } from "@/lib/first-touch";

// A Book / Schedule button: a link to CS's OMM booking page. The server
// renders the plain BOOKING_URL; on mount the visitor's UTMs, ad click id and
// landing page (first touch / last click, src/lib/first-touch.ts) are added,
// so a booking is credited to the same click a form lead would be, plus this
// page's address and the appointment type (in-home unless the page says).
export default function BookingLink({
  project,
  type = IN_HOME_TYPE,
  children,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Preset answer to the booking page's "What's your project?". */
  project?: BookingProject;
  /** Preset appointment type, by name slug; in-home unless given (e.g. PHONE_TYPE). */
  type?: string;
}) {
  const [href, setHref] = useState(BOOKING_URL);
  useEffect(() => {
    setHref(
      bookingUrlWithAttribution(BOOKING_URL, {
        firstTouch: readFirstTouch(),
        pageParams: new URLSearchParams(window.location.search),
        project,
        type,
        pageHref: window.location.href,
      })
    );
  }, [project, type]);
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

/** The centred "pick a time" button that replaced the inline Calendly widget. */
export function BookOnlineButton({
  project,
  type,
  label = "See Open Times & Book",
}: {
  project?: BookingProject;
  type?: string;
  label?: string;
}) {
  return (
    <div className="text-center">
      <BookingLink
        project={project}
        type={type}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-gold text-navy font-body font-semibold px-8 py-4 text-base hover:bg-yellow-400 transition-colors tracking-wide uppercase"
      >
        {label}
        <span aria-hidden>→</span>
      </BookingLink>
    </div>
  );
}
