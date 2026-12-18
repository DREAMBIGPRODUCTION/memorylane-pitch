import type { Metadata } from "next";
import Link from "next/link";
import { SheetFrame, SHEETS } from "@/components/sheets";

export const metadata: Metadata = {
  title: "Memory Lane — Sheets",
  robots: { index: false, follow: false },
};

export default function SheetsIndex() {
  return (
    <SheetFrame title="Sheets">
      <table className="sheet-table">
        <caption>One page each</caption>
        <thead>
          <tr>
            <th>Sheet</th>
            <th>Covers</th>
          </tr>
        </thead>
        <tbody>
          {SHEETS.map((sheet) => (
            <tr key={sheet.id}>
              <td>
                <Link href={`/sheets/${sheet.id}`}>{sheet.label}</Link>
              </td>
              <td>{sheet.covers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SheetFrame>
  );
}
