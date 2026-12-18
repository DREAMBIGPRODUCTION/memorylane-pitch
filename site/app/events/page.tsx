import type { Metadata } from "next";
import { EventsPage } from "@/components/events";

export const metadata: Metadata = {
  title: "Memory Lane — Event teams",
  description:
    "Festivals, popups, and events priced per show. Profit on a temporary photobooth splits in half. Contract income that is not the booth stays with Dreamstate.",
  robots: { index: false, follow: false },
};

export default function Events() {
  return <EventsPage />;
}
