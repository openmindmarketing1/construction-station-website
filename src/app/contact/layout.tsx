import type { Metadata } from "next";
import { HoursProvider } from "@/components/HoursContext";
import { getBusinessHours, splitHoursLine } from "@/lib/omm-hours";

export const metadata: Metadata = {
  title: "Get a Free Estimate",
  description:
    "Book your free design consultation — normally $299, free for new clients. Construction Station serves the Inland Empire. Call 909-797-6333 or fill out our estimate form.",
  alternates: { canonical: "/contact" },
};

export default async function ContactLayout({ children }: { children: React.ReactNode }) {
  // The page is a client component, so the hours are fetched here.
  const hours = await getBusinessHours();
  return <HoursProvider rows={hours.lines.map(splitHoursLine)}>{children}</HoursProvider>;
}
