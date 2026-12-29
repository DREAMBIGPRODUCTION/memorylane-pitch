import type { Metadata } from "next";
import { AgreementPage } from "@/components/agreement";

export const metadata: Metadata = {
  title: "Memory Lane: Agreement",
  description:
    "Master agreement and four exhibits for the Memory Lane rollout: Miami pilot, Wave 1, national scale-up, and the financing schedule.",
  robots: { index: false, follow: false },
};

export default function Agreement() {
  return <AgreementPage />;
}
