import { EXISTING_BOOTH_RULE, LOAN_BILLING, PRETAX_NOTE, WAVE_ONE } from "@/lib/content";
import { buildPlan, type PhaseId } from "@/lib/plan";
import {
  CITY_COUNT,
  CITY_OVERHEAD,
  EQUITY_SHARE,
  EVAL_MONTH,
  EXIT_BOOTHS,
  EXISTING_BOOTHS,
  FLOOR_HIGH,
  FLOOR_LOW,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  HOLD_MONTHS,
  HOLD_YEARS,
  INSTALL_CREW,
  INSTALL_DAY,
  INSTALL_PER_MACHINE,
  INSTALL_TRUCK,
  LOAN_RATE,
  MACHINES_PER_INSTALL_DAY,
  MANAGEMENT_FEE,
  MANAGEMENT_FEE_START,
  MANAGEMENT_FEE_STEP,
  MANAGEMENT_FEE_TRIGGER,
  NEW_BOOTHS,
  PILOT_BOOTHS,
  PILOT_END_MONTH,
  PILOT_MIN_GROSS,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  RATE_LOW,
  RATE_LINE_20,
  RATE_LINE_HIGH,
  RATE_LINE_LOW,
  PER_BOOTH_PLAN,
  LOAN_MACHINES,
  LOAN_PRINCIPAL,
  WAVE_LOAN_MACHINES,
  WAVE_LOAN_PRINCIPAL,
  TRAVEL_BUILD_MONTH,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_SHORT_MONTH,
  hardMoneyInterest,
  machineNetMonth,
  money,
  percent,
  yearThree,
} from "@/lib/deal";

const cashFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Cents, half up. The low-end cash table uses this so $233.33 and the running totals add. */
function cash(value: number): string {
  return cashFormat.format(Math.round(value * 100) / 100);
}

const PHASE_COPY: Record<PhaseId, { title: string; body: string }> = {
  short: {
    title: "Miami pilot, then the rest of the first 30.",
    body: `${WAVE_ONE} Months 1 and 2 draw no travel stipend and no note. Months 3 through 6 add ${money(TRAVEL_SHORT_MONTH)} a month on the notes. ${LOAN_BILLING} The first of those notes comes due in the build, not in these six months.`,
  },
  build: {
    title: "Place the rest, and stand up every city.",
    body: `The remaining booths go in over eighteen months. Ten a month for the first four of those months, then nine. Each of these months adds ${money(TRAVEL_BUILD_MONTH)} of travel to that draw. Standing management reaches all eleven cities before the exit year starts. The company pays each note, principal and interest. Commission is not used for the payment.`,
  },
  exit: {
    title: "Run the full fleet, then sell.",
    body: "No new booths. All 200 earn for the company for the whole year at the evaluation average. Commission is on the 196 machines this plan places. The 4 already on the ground are outside the agreement: commission on them stays with you, the 20% covers the whole company including them, and they stay open to relocation if there is a better plan and they are underperforming or resources are lacking, as long as any cancellation stays within the venue contract's bounds. This year matches the company valuation. The last note pays off in month 32, before the sale. At 200 total booths the equity is fully vested. A sale or an early exit accelerates any unvested remainder in full. The sale is at the end of month 36.",
  },
};

export function PlanPage() {
  const { months, phases } = buildPlan();
  const totals = phases.reduce(
    (sum, phase) => ({
      placed: sum.placed + phase.placed,
      gross: sum.gross + phase.gross,
      ebitda: sum.ebitda + phase.ebitda,
      principal: sum.principal + phase.principal,
      dreamstateDue: sum.dreamstateDue + phase.dreamstateDue,
      companyPrincipalDue: sum.companyPrincipalDue + phase.companyPrincipalDue,
      interest: sum.interest + phase.interest,
      commission: sum.commission + phase.commission,
    }),
    {
      placed: 0,
      gross: 0,
      ebitda: 0,
      principal: 0,
      dreamstateDue: 0,
      companyPrincipalDue: 0,
      interest: 0,
      commission: 0,
    },
  );
  const interestShort = hardMoneyInterest(totals.principal, LOAN_RATE, HARD_MONEY_MONTHS_SHORT);
  const commissionLeft = totals.commission - totals.dreamstateDue;
  const exitCommission = phases[2].commission;
  const fleetMonth = exitCommission / 12;
  const paceProjections = (
    [
      ["Base", PACE_BASE],
      ["Average", EVAL_MONTH],
      ["Mid", PACE_MID],
      ["High", PACE_HIGH],
    ] as const
  ).map(([label, gross]) => ({
    label,
    gross,
    commission: yearThree({ monthlyGrossEach: gross }).commission,
  }));
  const low = buildPlan(PACE_BASE);
  const lowNet = machineNetMonth(PACE_BASE);
  const lowSum = low.phases.reduce(
    (sum, phase) => ({
      install: sum.install + phase.install,
      commission: sum.commission + phase.commission,
      companyCash: sum.companyCash + phase.companyCash,
      dreamstateCash: sum.dreamstateCash + phase.dreamstateCash,
      combinedCash: sum.combinedCash + phase.combinedCash,
      ebitda: sum.ebitda + phase.ebitda,
    }),
    { install: 0, commission: 0, companyCash: 0, dreamstateCash: 0, combinedCash: 0, ebitda: 0 },
  );
  const lowSteady = low.months[HOLD_MONTHS - 1];
  const lowThinCompany = low.months.reduce((min, row) => (row.companyCash < min.companyCash ? row : min));
  const lowThinDream = low.months.reduce((min, row) =>
    row.dreamstateCash < min.dreamstateCash ? row : min,
  );
  const lowCompanyDown = low.months.filter((row) => row.companyCash < -0.005);
  const lowDreamDown = low.months.filter((row) => row.dreamstateCash < -0.005);
  const lowUncovered = low.months.filter((row) => !row.loanCovered);

  return (
    <div className="shell events-shell">
      <header className="nav">
        <a className="skip" href="#order">
          Skip to the plan
        </a>
        <a className="nav-brand" href="/">
          <span className="sq" aria-hidden="true" />
          Dreamstate
        </a>
        <div className="nav-links">
          <a href="#order">Order</a>
          <a href="#budget">Budget</a>
          <a href="#commission">Commission</a>
          <a href="#low">Low end</a>
          <a href="#holds">Holds</a>
          <a href="/memory-lane-proposal.pdf">Proposal</a>
          <a href="/sheets">Sheets</a>
        </div>
        <p className="nav-foot">Plan · Confidential · Dec 2026</p>
        <a className="text-link" href="/">
          Back to the proposal
        </a>
      </header>
      <main>
        <section className="chapter" id="order">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Plan</span>
              <span className="acc">Short to the sale</span>
            </p>
            <h1>Thirty-six months, in order.</h1>
            <p className="deck">
              This plan places the {totals.placed} new machines that take the count from{" "}
              {EXISTING_BOOTHS} to {EXIT_BOOTHS}. The install right is in the offer.{" "}
              {EXISTING_BOOTH_RULE}
            </p>
            <p className="deck">
              The written set is the{" "}
              <a className="text-link" href="/memory-lane-one-pager.pdf">one-pager</a>, the{" "}
              <a className="text-link" href="/memory-lane-projections.pdf">projection sheets</a>, the{" "}
              <a className="text-link" href="/memory-lane-milestones.pdf">milestones</a>, the{" "}
              <a className="text-link" href="/agreement">agreement</a> (
              <a className="text-link" href="/memory-lane-agreement.pdf">PDF</a>), and the{" "}
              <a className="text-link" href="/memory-lane-proposal.pdf">full proposal</a>. The draft
              agreement is for counsel. It is not legal advice, and it is not signed.
            </p>
            <p className="deck">
              The plan stands up {CITY_COUNT} cities and reaches the sale at the end of month{" "}
              {HOLD_MONTHS}. The exit year is the company evaluation: {money(EVAL_MONTH)} gross per
              booth per month, {EXIT_BOOTHS} booths in place the whole year. My revenue in this
              plan is the commission on the machines I place. The company&apos;s EBITDA and the
              sale are separate.
            </p>
            <p className="deck">
              The budget uses the long end of the hard-money window, {HARD_MONEY_MONTHS_LONG}{" "}
              billing months at {percent(LOAN_RATE)}, counted inclusively. {LOAN_BILLING} Paying a
              note off at {HARD_MONEY_MONTHS_SHORT} months would put the interest at{" "}
              {money(interestShort)} instead of {money(totals.interest)}. {PRETAX_NOTE}
              Event crews, trucks, and grants are not in these rows. A show is priced on its own
              page before anyone is booked.
            </p>

            <ol className="steps">
              {phases.map((phase, index) => (
                <li className="step" key={phase.id}>
                  <p className="kicker">
                    0{index + 1} · Months {phase.from}–{phase.to}
                  </p>
                  <h3>{PHASE_COPY[phase.id].title}</h3>
                  <p>{PHASE_COPY[phase.id].body}</p>
                  <p>
                    {phase.placed} booths placed. {phase.earningAtEnd} earning at the end.{" "}
                    {phase.citiesAtEnd} {phase.citiesAtEnd === 1 ? "city" : "cities"} standing.
                    Gross {money(phase.gross)}. EBITDA {money(phase.ebitda)}.
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="chapter" id="budget">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Budget</span>
              <span className="acc">Adds up to the totals</span>
            </p>
            <h2>Each phase, then each month.</h2>
            <p className="deck">
              Gross is {money(EVAL_MONTH)} times the booths earning that month, including the{" "}
              {EXISTING_BOOTHS} already on the ground. Commission is on the placed machines only.
              These rows are direct rooms: venue {percent(0.2)}, then maintenance, then commission
              on each placed machine’s own year. Monthly gross sets the rate. Commission brackets
              reset at month 13 and month 25. City management is {money(CITY_OVERHEAD)} a month for
              each city that is open.
              The management fee starts at {money(MANAGEMENT_FEE)} in month {MANAGEMENT_FEE_START}{" "}
              and steps to {money(MANAGEMENT_FEE_STEP)} once company cash, before the fee, has
              stayed above {money(MANAGEMENT_FEE_TRIGGER)} for three months. The travel stipend is{" "}
              {money(0)} in months 1 and 2, {money(TRAVEL_ON_FIRST)} across months 3 through 6, and{" "}
              {money(TRAVEL_ON_BUILD)} across the build. EBITDA is what remains after commission, the
              fee, city management, and that stipend.
            </p>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger wide">
                <caption className="sr-only">Phase budget rolling up to the 36-month total</caption>
                <thead>
                  <tr>
                    <th scope="col">Phase</th>
                    <th scope="col">Placed</th>
                    <th scope="col">Gross</th>
                    <th scope="col">Travel in the notes</th>
                    <th scope="col">Management fee</th>
                    <th scope="col">EBITDA</th>
                    <th scope="col">Company principal</th>
                    <th scope="col">Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {phases.map((phase) => (
                    <tr key={phase.id}>
                      <td>
                        {phase.label}
                        <br />
                        <span className="fine">
                          Months {phase.from}–{phase.to}
                        </span>
                      </td>
                      <td>{phase.placed}</td>
                      <td>{money(phase.gross)}</td>
                      <td>{money(phase.travel)}</td>
                      <td>{money(phase.managementFee)}</td>
                      <td>{money(phase.ebitda)}</td>
                      <td>{money(phase.companyPrincipalDue)}</td>
                      <td>{money(phase.interest)}</td>
                    </tr>
                  ))}
                  <tr className="hi">
                    <td>36 months</td>
                    <td>{totals.placed}</td>
                    <td>{money(totals.gross)}</td>
                    <td>{money(phases.reduce((sum, phase) => sum + phase.travel, 0))}</td>
                    <td>{money(phases.reduce((sum, phase) => sum + phase.managementFee, 0))}</td>
                    <td>{money(totals.ebitda)}</td>
                    <td>{money(totals.companyPrincipalDue)}</td>
                    <td>{money(totals.interest)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="fine">
              {totals.placed} new booths at {money(PER_BOOTH_PLAN)} are{" "}
              {money(totals.placed * PER_BOOTH_PLAN)} of machines. The first {PILOT_BOOTHS} of those,
              {money(PILOT_BOOTHS * PER_BOOTH_PLAN)}, are funded by the owners and are not in the
              notes. The borrowed machines are {money(LOAN_MACHINES)}. Travel adds{" "}
              {money(phases.reduce((sum, phase) => sum + phase.travel, 0))}, so the principal is{" "}
              {money(LOAN_PRINCIPAL)}. Months 3 through 6 borrow {money(WAVE_LOAN_PRINCIPAL)}:{" "}
              {money(WAVE_LOAN_MACHINES)} of machines and {money(TRAVEL_ON_FIRST)} of stipend.
              Nine-month interest on those notes is{" "}
              {money(hardMoneyInterest(WAVE_LOAN_PRINCIPAL, LOAN_RATE, HARD_MONEY_MONTHS_LONG))}.
              The company pays the {money(totals.principal)} of principal in the table and{" "}
              {money(totals.interest)} of interest. Nothing is taken from the{" "}
              {money(totals.commission)} of commission. The management fee is paid on top of that
              commission. The exit year on its own
              is the valuation: gross {money(phases[2].gross)}, EBITDA {money(phases[2].ebitda)}.
              These rows are the budget, with the fee, the travel reserve, and the rate set by
              monthly gross. {EXISTING_BOOTH_RULE} Gross includes those booths. Commission does not.
            </p>

            <h3 className="subhead">Month by month</h3>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger wide">
                <caption className="sr-only">Monthly operating budget and loan payments</caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Placed</th>
                    <th scope="col">Earning</th>
                    <th scope="col">Gross</th>
                    <th scope="col">Commission</th>
                    <th scope="col">Cities</th>
                    <th scope="col">EBITDA</th>
                    <th scope="col">Company principal</th>
                    <th scope="col">Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {months.map((row) => (
                    <tr key={row.month} className={row.phase === "exit" ? "hi" : undefined}>
                      <td>{row.month}</td>
                      <td>{row.placed}</td>
                      <td>{row.earning}</td>
                      <td>{money(row.gross)}</td>
                      <td>{money(row.commission)}</td>
                      <td>{row.cities}</td>
                      <td>{money(row.ebitda)}</td>
                      <td>{money(row.companyPrincipalDue)}</td>
                      <td>{money(row.interest)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="fine">
              Company principal is the whole balloon, machines and the travel drawn with that note.
              Interest is the whole note. The company pays both. Commission is not reduced by
              either one. The original {EXISTING_BOOTHS} booths are not financed again. Install
              labor and the truck are not in this budget and not in EBITDA. They are cash in the
              low-end section. Highlighted months are the exit year.
            </p>
          </div>
        </section>

        <section className="chapter" id="commission">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Revenue</span>
              <span className="acc">Commission, fee, and stipend</span>
            </p>
            <h2>What I collect, month by month.</h2>
            <p className="deck">
              Commission is the rate monthly gross sets, paid on each machine&apos;s net. The
              management fee is on top of it, from month {MANAGEMENT_FEE_START}. Neither figure is
              the company&apos;s EBITDA, and neither is the equity paid at the sale. An outside
              broker is paid 8% of gross on the rooms that broker opens. These rows are direct
              rooms, so that 8% is not in them. The same months at {money(PACE_BASE)} gross, after
              install and the hard-money payments, are in the low-end section.
            </p>
            <p className="deck">
              Over {HOLD_MONTHS} months the commission is {money(totals.commission)}. The company
              pays the notes, so that commission stays whole. Once {EXIT_BOOTHS} booths are
              earning, commission on the {totals.placed} placed machines is {money(fleetMonth)} a
              month. Months 33 through{" "}
              {HOLD_MONTHS} are after the last note, so that {money(fleetMonth)} stays.
            </p>

            <h3 className="subhead">If {EXIT_BOOTHS} booths ran a full year at one pace</h3>
            <p>
              These are not the 36-month ramp. They are the commission on a full fleet for one
              year. The month rows below use the {money(EVAL_MONTH)} average. Gross is under{" "}
              {money(RATE_LINE_20)}, and machine net is under {money(RATE_LINE_LOW)}, so the rate
              stays {percent(RATE_LOW)}. At mid, gross has reached {money(RATE_LINE_20)} and is
              under {money(RATE_LINE_HIGH)}, so those months are 20% on the whole net. At{" "}
              {money(PACE_HIGH)}, gross is at or above {money(RATE_LINE_HIGH)}, so those months are
              30% on the whole net.
            </p>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger">
                <caption className="sr-only">
                  Full-year commission if every booth ran at one pace
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Pace</th>
                    <th scope="col">Gross per booth</th>
                    <th scope="col">Commission, one year</th>
                    <th scope="col">Average month</th>
                  </tr>
                </thead>
                <tbody>
                  {paceProjections.map((pace) => (
                    <tr key={pace.label} className={pace.gross === EVAL_MONTH ? "hi" : undefined}>
                      <td>{pace.label}</td>
                      <td>{money(pace.gross)}</td>
                      <td>{money(pace.commission)}</td>
                      <td>{money(pace.commission / 12)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="subhead">Each month of this plan</h3>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger wide">
                <caption className="sr-only">Monthly commission revenue</caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Earning</th>
                    <th scope="col">Commission</th>
                    <th scope="col">Management fee</th>
                    <th scope="col">Kept this month</th>
                    <th scope="col">Commission in hand</th>
                  </tr>
                </thead>
                <tbody>
                  {months.map((row) => (
                    <tr key={row.month} className={row.phase === "exit" ? "hi" : undefined}>
                      <td>{row.month}</td>
                      <td>{row.earning}</td>
                      <td>{money(row.commission)}</td>
                      <td>{money(row.managementFee)}</td>
                      <td>{money(row.dreamstateCash)}</td>
                      <td>{money(row.commissionAfterLoan)}</td>
                    </tr>
                  ))}
                  <tr className="hi">
                    <td>{HOLD_MONTHS} months</td>
                    <td>{EXIT_BOOTHS}</td>
                    <td>{money(totals.commission)}</td>
                    <td>{money(phases.reduce((sum, phase) => sum + phase.managementFee, 0))}</td>
                    <td>{money(phases.reduce((sum, phase) => sum + phase.dreamstateCash, 0))}</td>
                    <td>{money(commissionLeft)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="fine">
              Kept this month is the commission, the management fee, and the travel stipend. Commission
              in hand is the running commission. The company pays the notes, so neither column is
              reduced by principal or interest. The stipend is not taken from commission. Highlighted months are the exit year. Figures on this page
              are rounded to the nearest dollar. The{" "}
              <a className="text-link" href="/memory-lane-proposal.pdf">
                written proposal
              </a>{" "}
              is the same budget.
            </p>
          </div>
        </section>

        <section className="chapter" id="low">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Cash</span>
              <span className="acc">Low end, after the bills</span>
            </p>
            <h2>What is left at {money(PACE_BASE)}, month by month.</h2>
            <p className="deck">
              This is cash at the low end, as the booths go into rooms. The low end is{" "}
              {money(PACE_BASE)} gross a booth a month, inside the {money(FLOOR_LOW)} to{" "}
              {money(FLOOR_HIGH)} floor. The company evaluation stays at {money(EVAL_MONTH)}. These
              rows do not change EBITDA, and they do not change the sale.
            </p>
            <p className="deck">
              A crew of two is {money(INSTALL_CREW)} for the day and the truck is {money(INSTALL_TRUCK)}.
              Three machines go in that day, so the install is {money(INSTALL_DAY)} divided by{" "}
              {MACHINES_PER_INSTALL_DAY}, about {money(INSTALL_PER_MACHINE)} a machine. The{" "}
              {EXISTING_BOOTHS} booths already on the ground are not installed again.{" "}
              {totals.placed} new machines are {cash(lowSum.install)}. The {money(PER_BOOTH_PLAN)}{" "}
              allowance was described as the machine, delivery, and a first install. This crew and
              truck are counted on their own, and they are not taken out of that allowance or out
              of the loan. The company pays the install. It is not taken out of the commission a
              second time.
            </p>
            <p>
              At {money(PACE_BASE)}, a booth&apos;s net is {cash(lowNet)} after the venue&apos;s 20%
              and that booth&apos;s maintenance. Gross stays under {money(RATE_LINE_20)}, and that
              net stays under {money(RATE_LINE_LOW)}, so the commission is {percent(RATE_LOW)} every
              month. Over{" "}
              {HOLD_MONTHS} months the commission is {cash(lowSum.commission)}. The company pays
              the notes, including the travel in them, so that commission is not reduced. The
              management fee and the travel stipend are added on top. I keep {cash(lowSum.dreamstateCash)}. The
              company keeps {cash(lowSum.companyCash)} after commission, the fee, the city
              allowance, the install, and the full interest and principal. Together, after every
              outside bill, the {HOLD_MONTHS} months leave{" "}
              {cash(lowSum.combinedCash)}. EBITDA across those months is {cash(lowSum.ebitda)}.
              That figure still omits the install and the loan, which is why the cash is lower.
            </p>
            <p>
              Once {EXIT_BOOTHS} booths are earning and the last note is paid, a month leaves the
              company {cash(lowSteady.companyCash)} and I keep {cash(lowSteady.dreamstateCash)},{" "}
              {cash(lowSteady.combinedCash)} together. Months 33 through {HOLD_MONTHS} are that
              month. {lowCompanyDown.length === 0 && lowDreamDown.length === 0
                ? "No month goes negative for either side, including the balloon months. The running total is there because a balloon is paid from cash already earned."
                : "A balloon month can go negative while the running total is still positive."}{" "}
              The thinnest company month is month {lowThinCompany.month},{" "}
              {cash(lowThinCompany.companyCash)}, with {lowThinCompany.earning} booths earning.
              The thinnest month for me is month {lowThinDream.month},{" "}
              {cash(lowThinDream.dreamstateCash)}. The commission is not used to pay a note.
            </p>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger">
                <caption className="sr-only">Low-end cash by phase</caption>
                <thead>
                  <tr>
                    <th scope="col">Phase</th>
                    <th scope="col">Company keeps</th>
                    <th scope="col">I keep</th>
                    <th scope="col">Together</th>
                    <th scope="col">Install</th>
                  </tr>
                </thead>
                <tbody>
                  {low.phases.map((phase) => (
                    <tr key={phase.id}>
                      <td>
                        {phase.label}
                        <br />
                        <span className="fine">
                          Months {phase.from}–{phase.to}
                        </span>
                      </td>
                      <td>{cash(phase.companyCash)}</td>
                      <td>{cash(phase.dreamstateCash)}</td>
                      <td>{cash(phase.combinedCash)}</td>
                      <td>{cash(phase.install)}</td>
                    </tr>
                  ))}
                  <tr className="hi">
                    <td>{HOLD_MONTHS} months</td>
                    <td>{cash(lowSum.companyCash)}</td>
                    <td>{cash(lowSum.dreamstateCash)}</td>
                    <td>{cash(lowSum.combinedCash)}</td>
                    <td>{cash(lowSum.install)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="subhead">Each month at {money(PACE_BASE)}</h3>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger wide">
                <caption className="sr-only">
                  Monthly cash at the low end after install and hard-money payments
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Earning</th>
                    <th scope="col">New</th>
                    <th scope="col">Install</th>
                    <th scope="col">Company</th>
                    <th scope="col">Company so far</th>
                    <th scope="col">I keep</th>
                    <th scope="col">I keep, so far</th>
                    <th scope="col">Together</th>
                  </tr>
                </thead>
                <tbody>
                  {low.months.map((row) => (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>{row.earning}</td>
                      <td>{row.placed}</td>
                      <td>{cash(row.install)}</td>
                      <td className={row.companyCash < -0.005 ? "down" : undefined}>
                        {cash(row.companyCash)}
                      </td>
                      <td>{cash(row.companyCashRunning)}</td>
                      <td className={row.dreamstateCash < -0.005 ? "down" : undefined}>
                        {cash(row.dreamstateCash)}
                      </td>
                      <td>{cash(row.dreamstateCashRunning)}</td>
                      <td>{cash(row.combinedCash)}</td>
                    </tr>
                  ))}
                  <tr className="hi">
                    <td>{HOLD_MONTHS}</td>
                    <td>{EXIT_BOOTHS}</td>
                    <td>{totals.placed}</td>
                    <td>{cash(lowSum.install)}</td>
                    <td>{cash(lowSum.companyCash)}</td>
                    <td>{cash(lowSum.companyCash)}</td>
                    <td>{cash(lowSum.dreamstateCash)}</td>
                    <td>{cash(lowSum.dreamstateCash)}</td>
                    <td>{cash(lowSum.combinedCash)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="fine">
              Company is machine net, minus commission, the management fee, the city allowance, the
              install, the full interest, and the full principal balloon. I keep the commission, the
              fee, and the travel stipend in the month it is paid. Together is the two keeps added
              up. The company repays the stipend inside the balloon, because it was drawn on the
              note. Venue share and machine maintenance are already
              out of machine net. A month that places 5 or 10 machines is charged per machine, not
              rounded up to a full truck day. A short day would still rent the truck. That ceiling
              is not in these rows. Months 11 through 24 place 9, which is three full days. Event
              trucks stay on the events page. These rows are direct rooms, so an outside
              broker&apos;s 8% is not deducted. The{" "}
              <a className="text-link" href="/memory-lane-proposal.pdf">
                written proposal
              </a>{" "}
              is this budget.
            </p>
          </div>
        </section>

        <section className="chapter" id="holds">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Holds</span>
              <span className="acc">What I have to do</span>
            </p>
            <h2>Milestones, and the work behind them.</h2>
            <p className="deck">
              These are the marks I can be held to. A site Memory Lane declines in writing is not a
              missed placement. I do not install on a site that has not been approved.
            </p>
            <ol className="steps">
              <li className="step">
                <p className="kicker">The role</p>
                <h3>Creative Strategist Officer. The right to install {EXIT_BOOTHS}.</h3>
                <p>
                  This plan places {totals.placed} new machines, which takes the count from{" "}
                  {EXISTING_BOOTHS} to {EXIT_BOOTHS}. {EXISTING_BOOTH_RULE} The install right is in
                  the offer.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Before month 1</p>
                <h3>Sign, then introduce.</h3>
                <p>
                  No venue, broker, or crew lead is named before both sides sign. The first
                  introductions come after that signature.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Months 1 to {PILOT_END_MONTH}</p>
                <h3>{PILOT_BOOTHS} booths in Miami.</h3>
                <p>
                  The pilot is placed within 45 to 60 days. Memory Lane&apos;s owners fund these{" "}
                  {PILOT_BOOTHS} booths, {money(PILOT_BOOTHS * PER_BOOTH_PLAN)}, and that money is
                  not a loan. Each booth has a {money(PILOT_MIN_GROSS)} a month minimum average gross
                  target, if Memory Lane supplies the {PILOT_BOOTHS} booths and the sites are
                  approved on time. I can relocate an underperforming pilot booth to a stronger
                  approved venue. The travel stipend is {money(0)} in these months.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Month 6</p>
                <h3>The first {NEW_BOOTHS} are in, or declined.</h3>
                <p>
                  I originate the rooms, install the booths that are approved, and supply them.
                  Standing management is in the cities those booths land in. This budget has two
                  cities open by month 6. Hitting {NEW_BOOTHS} new booths vests the first 5%.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Each payoff month</p>
                <h3>The company pays the note.</h3>
                <p>
                  {LOAN_BILLING} The company pays that draw, including any travel stipend in it, and
                  the interest. Commission is not used. The payment does not change a vested equity
                  tranche. The management fee is not a loan payment. Memory Lane follows my
                  direction in securing reasonable
                  financing, according to the rate of growth and the ability to scale. Memory Lane
                  furnishes the current finances, keeps the accounting, maintains the manufacturer,
                  and keeps the software, the tracking, and the backend requests that make the
                  systems scale.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Month 24</p>
                <h3>{EXIT_BOOTHS} booths. {CITY_COUNT} cities.</h3>
                <p>
                  The fleet that the exit year values is in place before that year starts. Every
                  city on the map has someone responsible for the booths that stay.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Every month</p>
                <h3>The booths stay up, and the invoice goes out.</h3>
                <p>
                  Logistics, supply, and repairs for the booths that stay. Commission is invoiced
                  within 15 days of that month’s collection. From month {MANAGEMENT_FEE_START} the
                  management fee is on the same invoice. An outside broker is paid 8% of that
                  machine’s gross as it is collected.
                </p>
              </li>
              <li className="step">
                <p className="kicker">When there is a show</p>
                <h3>Price it before the crew is booked.</h3>
                <p>
                  A temporary photobooth install splits its profit 50/50 after the show costs. Income
                  in that contract that is not the booth is mine. I may also take real estate
                  development and event production for these clients on my own account, outside
                  the company. None of that is in this monthly budget.
                </p>
              </li>
              <li className="step">
                <p className="kicker">Month {HOLD_MONTHS}</p>
                <h3>Sell the company.</h3>
                <p>
                  The hard-money notes are already paid off. The full {percent(EQUITY_SHARE)} is vested
                  at {EXIT_BOOTHS} total booths, and that stake covers the whole company, including
                  the {EXISTING_BOOTHS} booths already on the ground. Memory Lane holders hold the
                  rest. If the sale comes earlier, unvested equity accelerates at closing. In this
                  model the monthly commission ends at the sale.
                </p>
              </li>
            </ol>

            <h3 className="subhead">What I am responsible for</h3>
            <div className="split">
              <article className="card">
                <p className="kicker">Operating</p>
                <h3>The network</h3>
                <p>Originate placements. Install, move, supply, and repair the booths that stay.</p>
                <p>
                  Stand up city management as the cities open, through all {CITY_COUNT}. Custom
                  work only when a room needs more than the standard booth.
                </p>
              </article>
              <article className="card">
                <p className="kicker">Money</p>
                <h3>Commission stays whole</h3>
                <p>
                  The company pays each hard-money note, machines, travel, and interest. That
                  payment is not taken from commission, and it does not change the{" "}
                  {percent(EQUITY_SHARE)} equity.
                </p>
                <p>
                  The management fee is separate. It starts at {money(MANAGEMENT_FEE)} in month{" "}
                  {MANAGEMENT_FEE_START} and steps to {money(MANAGEMENT_FEE_STEP)} after company
                  cash, before the fee, has cleared {money(MANAGEMENT_FEE_TRIGGER)} for three
                  months.
                </p>
              </article>
              <article className="card">
                <p className="kicker">Boundaries</p>
                <h3>What this plan does not include</h3>
                <p>
                  No introductions before the signature. No equity sold to fund booths. No event
                  crew, truck, or grant inside the monthly rate. Real estate development and event
                  production I do on my own account are not company revenue.
                </p>
                <p>
                  Memory Lane approves every site, owns the machines, and pays the notes.
                </p>
              </article>
            </div>
            <p className="fine">
              This is the planning order for a sale at the end of year {HOLD_YEARS}. It is not an
              appraisal, not a loan quote, and not a promise that every city opens in a named
              sequence. The month rows are the budget. The milestones are what I am accountable
              for.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
