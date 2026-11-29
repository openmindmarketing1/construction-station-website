"use client";

// Carries the server-fetched hours (src/lib/omm-hours.ts) into client pages
// such as /contact, which cannot fetch on the server themselves.

import { createContext, useContext } from "react";

export type HoursRow = { day: string; time: string };

const HoursContext = createContext<HoursRow[]>([]);

export function HoursProvider({ rows, children }: { rows: HoursRow[]; children: React.ReactNode }) {
  return <HoursContext.Provider value={rows}>{children}</HoursContext.Provider>;
}

export function useHoursRows(): HoursRow[] {
  return useContext(HoursContext);
}
