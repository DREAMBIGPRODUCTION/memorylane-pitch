import type { Metadata } from "next";
import { PlanPage } from "@/components/plan";

export const metadata: Metadata = {
  title: "Memory Lane — 36-month plan",
  description:
    "The order from signature to sale: short term, the build, the exit year, a monthly budget, and the milestones Dreamstate holds.",
  robots: { index: false, follow: false },
};

export default function Plan() {
  return <PlanPage />;
}
