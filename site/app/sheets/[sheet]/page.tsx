import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SheetBody, SheetFrame, SHEETS, type SheetId } from "@/components/sheets";

export const instant = false;

export function generateStaticParams() {
  return SHEETS.map((sheet) => ({ sheet: sheet.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sheet: string }>;
}): Promise<Metadata> {
  const { sheet } = await params;
  const found = SHEETS.find((item) => item.id === sheet);
  return {
    title: found ? `Memory Lane: ${found.title}` : "Memory Lane",
    robots: { index: false, follow: false },
  };
}

export default async function SheetPage({ params }: { params: Promise<{ sheet: string }> }) {
  const { sheet } = await params;
  const found = SHEETS.find((item) => item.id === sheet);
  if (!found) notFound();
  return (
    <SheetFrame id={found.id} title={found.title}>
      <SheetBody id={found.id as SheetId} />
    </SheetFrame>
  );
}
