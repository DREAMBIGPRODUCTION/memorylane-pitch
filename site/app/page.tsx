import { Chrome } from "@/components/chrome";
import { Cover } from "@/components/cover";
import { Cities, Close, Raise } from "@/components/growth";
import { Booth, Dollars, Gate, Path, Rates, Terms, Work } from "@/components/partnership";
import { YearThreeSection } from "@/components/year3";

export default function Home() {
  return (
    <div className="shell">
      <Chrome />
      <main>
        <Cover />
        <Booth />
        <Work />
        <Gate />
        <Rates />
        <Dollars />
        <Path />
        <Terms />
        <Raise />
        <YearThreeSection />
        <Cities />
        <Close />
      </main>
    </div>
  );
}
