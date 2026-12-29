import type { ReactNode } from "react";
import Link from "next/link";
import { EXISTING_BOOTH_RULE, EQUITY_VESTING, LOAN_BILLING, LOAN_NOTE, PRETAX_NOTE, TRAVEL_STIPEND } from "@/lib/content";
import { buildPlan, type PhaseRollup } from "@/lib/plan";
import { SAMPLE_SHOW, showEconomics } from "@/lib/events";
import {
  BROKER_SHARE,
  BROKER_VENUE_SHARE,
  BROKER_COMPANY_SHARE,
  CAPITAL,
  CITY_COUNT,
  CITY_OVERHEAD,
  COMPANY_SHARE,
  EQUITY_SHARE,
  EVAL_MONTH,
  EVENT_PROFIT_SHARE,
  EXIT_BOOTHS,
  EXISTING_BOOTHS,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  HOLD_YEARS,
  LOAN_RATE,
  MANAGEMENT_FEE,
  MANAGEMENT_FEE_START,
  MANAGEMENT_FEE_STEP,
  MANAGEMENT_FEE_STREAK,
  MANAGEMENT_FEE_TRIGGER,
  MULTIPLE_BASE,
  NEW_BOOTHS,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  LOAN_BOOTHS,
  LOAN_MACHINES,
  LOAN_PRINCIPAL,
  WAVE_LOAN_PRINCIPAL,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  PILOT_CAPITAL,
  PILOT_END_MONTH,
  PRIOR_ALL_LOAN,
  RATE_LOW,
  RATE_LINE_20,
  RATE_LINE_HIGH,
  RATE_LINE_LOW,
  RATE_YEAR_20,
  TRAVEL_BUILD_MONTH,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_RESERVE,
  TRAVEL_SHORT_MONTH,
  TRAVEL_SHORT_MONTHS,
  VENUE_SHARE,
  brokerMachineYear,
  hardMoneyInterest,
  locationEconomics,
  money,
  percent,
  yearThree,
} from "@/lib/deal";

export const SHEETS = [
  { id: "deal", label: "Deal", title: "Deal", covers: "Splits, fee, loan" },
  { id: "machine", label: "Machine", title: "One booth", covers: "Four paces, month and year" },
  { id: "broker", label: "Broker", title: "Direct room and broker room", covers: "75 / 17 / 8" },
  { id: "plan", label: "36 months", title: "36 months", covers: "$5,000 and $4,000" },
  { id: "year3", label: "Year 3", title: "Year 3", covers: "200 booths at 4×" },
  { id: "events", label: "Events", title: "Events", covers: "50 / 50 and one show" },
] as const;

export type SheetId = (typeof SHEETS)[number]["id"];

const PACES = [
  ["Base", PACE_BASE],
  ["Average", EVAL_MONTH],
  ["Mid", PACE_MID],
  ["High", PACE_HIGH],
] as const;

const SHOW = SAMPLE_SHOW;

export function SheetFrame({
  id,
  title,
  children,
}: {
  id?: SheetId;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="sheet-page">
      <header className="sheet-bar">
        <Link className="nav-brand" href="/sheets">
          <span className="sq" aria-hidden="true" />
          Sheets
        </Link>
        <nav aria-label="Sheets">
          {SHEETS.map((sheet) => (
            <Link
              key={sheet.id}
              href={`/sheets/${sheet.id}`}
              aria-current={sheet.id === id ? "page" : undefined}
            >
              {sheet.label}
            </Link>
          ))}
        </nav>
        <span className="sheet-confidential">Confidential</span>
        <Link className="text-link" href="/">
          Proposal
        </Link>
      </header>
      <main>
        <h1>{title}</h1>
        <p className="fine">{PRETAX_NOTE}</p>
        {children}
      </main>
    </div>
  );
}

export function SheetBody({ id }: { id: SheetId }) {
  if (id === "deal") return <DealSheet />;
  if (id === "machine") return <MachineSheet />;
  if (id === "broker") return <BrokerSheet />;
  if (id === "plan") return <PlanSheet />;
  if (id === "year3") return <YearSheet />;
  return <EventsSheet />;
}

function Stack({
  caption,
  groups,
}: {
  caption: string;
  groups: { name: string; rows: readonly (readonly [string, string])[] }[];
}) {
  return (
    <div className="sheet-scroll" tabIndex={0}>
    <table className="sheet-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col">Figure</th>
        </tr>
      </thead>
      {groups.map((group) => (
        <tbody key={group.name}>
          <tr className="group">
            <th colSpan={2} scope="colgroup">{group.name}</th>
          </tr>
          {group.rows.map(([item, figure]) => (
            <tr key={`${group.name}-${item}`}>
              <td>{item}</td>
              <td>{figure}</td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
    </div>
  );
}

function Grid({
  caption,
  columns,
  rows,
  mark,
  markAt,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  mark?: string;
  markAt?: number;
}) {
  return (
    <div className="sheet-scroll" tabIndex={0}>
    <table className="sheet-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.join("|")}
            className={mark && row[markAt ?? 0] === mark ? "is-case" : undefined}
          >
            {row.map((cell, index) => (
              <td key={`${row[0]}-${index}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

function DealSheet() {
  return (
    <div className="sheet-grid">
      <Stack
        caption="Splits"
        groups={[
          {
            name: "Equity",
            rows: [
              ["At signing", "None vested"],
              ["30 new booths", "5% vests and locks"],
              ["100 total booths", "7.5% more. 12.5% vested"],
              ["200 total booths", `7.5% more. Full ${percent(EQUITY_SHARE)} vested`],
              ["Sale or early exit", "Unvested equity accelerates in full"],
              ["Clawback", "None. A vested tranche stays"],
              ["Memory Lane holders", `The rest, ${percent(1 - EQUITY_SHARE)} when fully vested`],
            ],
          },
          {
            name: "Direct room",
            rows: [
              ["Company", percent(COMPANY_SHARE)],
              ["Venue", percent(VENUE_SHARE)],
              ["Commission base", "Company share minus maintenance"],
              ["Rate", "Set by monthly gross"],
            ],
          },
          {
            name: "Rate",
            rows: [
              [`Gross under ${money(RATE_LINE_20)}`, `${percent(RATE_LOW)} of net, up to ${money(RATE_LINE_LOW)}`],
              [
                `${money(RATE_LINE_20)} until ${money(RATE_LINE_HIGH)}`,
                `${percent(0.2)} of the whole net`,
              ],
              [`${money(RATE_LINE_HIGH)} or more`, `${percent(0.3)} of the whole net`],
              [`Year gross above ${money(RATE_YEAR_20)}`, `${percent(0.2)} holds, unless that month is at 30%`],
            ],
          },
          {
            name: "Outside broker",
            rows: [
              ["Company", percent(BROKER_COMPANY_SHARE)],
              ["Venue", percent(BROKER_VENUE_SHARE)],
              ["Broker", `${percent(BROKER_SHARE)} of gross, as collected`],
            ],
          },
          {
            name: "Temporary photobooth",
            rows: [
              ["Profit", `${percent(EVENT_PROFIT_SHARE)} / ${percent(1 - EVENT_PROFIT_SHARE)}`],
              ["No surplus", "Loss stays with the company"],
              ["Not the booth", "Mine"],
            ],
          },
        ]}
      />
      <Stack
        caption="Fixed amounts"
        groups={[
          {
            name: "Network",
            rows: [
              ["Booths today", String(EXISTING_BOOTHS)],
              ["Commission on the 4", "Stays with Phil. I did not place them."],
              ["In the equity", "The vested 20% covers the whole company, including the 4."],
              ["Relocation", "Open if there is a better plan and they are underperforming or resources are lacking, as long as cancellation stays within the venue contract."],
              ["Booths at the sale", String(EXIT_BOOTHS)],
              ["Cities", String(CITY_COUNT)],
              ["City allowance", `${money(CITY_OVERHEAD)} / city / month`],
              ["Sale", `End of year ${HOLD_YEARS}`],
              ["Value factor", `${MULTIPLE_BASE}× EBITDA`],
            ],
          },
          {
            name: "Machines and travel",
            rows: [
              ["Allowance / booth", money(PER_BOOTH_PLAN)],
              [`Owner-funded pilot, ${PILOT_BOOTHS} booths`, `${money(PILOT_CAPITAL)}. Not a note.`],
              [`First ${NEW_BOOTHS} machines`, money(CAPITAL)],
              [`Travel, months 1 to ${PILOT_END_MONTH}`, `${money(0)} (Miami pilot, ${PILOT_BOOTHS} booths)`],
              [
                `Travel, months ${PILOT_END_MONTH + 1} to ${TRAVEL_SHORT_MONTHS}`,
                `${money(TRAVEL_SHORT_MONTH)} / month. ${money(TRAVEL_ON_FIRST)}`,
              ],
              ["Travel, months 7 to 24", `${money(TRAVEL_BUILD_MONTH)} / month. ${money(TRAVEL_ON_BUILD)}`],
              ["Travel in the notes", money(TRAVEL_RESERVE)],
              [`Machines on the notes, ${LOAN_BOOTHS} booths`, money(LOAN_MACHINES)],
              ["Principal", money(LOAN_PRINCIPAL)],
              ["If the pilot had been borrowed", money(PRIOR_ALL_LOAN)],
            ],
          },
          {
            name: "Loan",
            rows: [
              ["Rate", `${percent(LOAN_RATE)} a year`],
              ["Months 3 to 6 notes", money(WAVE_LOAN_PRINCIPAL)],
              ["9-month interest, months 3 to 6", money(hardMoneyInterest(WAVE_LOAN_PRINCIPAL, LOAN_RATE, HARD_MONEY_MONTHS_LONG))],
              ["9-month interest, all notes", money(hardMoneyInterest(LOAN_PRINCIPAL, LOAN_RATE, HARD_MONEY_MONTHS_LONG))],
              ["6-month interest, all notes", money(hardMoneyInterest(LOAN_PRINCIPAL, LOAN_RATE, HARD_MONEY_MONTHS_SHORT))],
              ["Term", LOAN_BILLING],
              ["What the notes are", LOAN_NOTE],
              ["From commission", money(0)],
              ["Company pays", "Principal and interest"],
              ["Balance at the sale", money(0)],
            ],
          },
          {
            name: "Management fee",
            rows: [
              [`From month ${MANAGEMENT_FEE_START}`, `${money(MANAGEMENT_FEE)} / month`],
              [
                `After ${MANAGEMENT_FEE_STREAK} months above ${money(MANAGEMENT_FEE_TRIGGER)}`,
                `${money(MANAGEMENT_FEE_STEP)} / month`,
              ],
            ],
          },
        ]}
      />
    </div>
  );
}

function machineMonth(monthly: number) {
  const year = locationEconomics(monthly * 12);
  const month = year.year.months[0];
  return [
    money(monthly),
    money(year.venue / 12),
    money(year.company / 12),
    money(year.maintenance / 12),
    money(month.net),
    percent(month.rate),
    money(month.fee),
    money(month.net - month.fee),
  ];
}

function machineYear(monthly: number) {
  const year = locationEconomics(monthly * 12);
  return [
    money(monthly),
    money(year.venue),
    money(year.company),
    money(year.maintenance),
    money(year.pool),
    percent(year.commission.rate),
    money(year.commission.fee),
    money(year.left),
  ];
}

const MACHINE_COLUMNS = [
  "Pace",
  "Gross",
  "Venue",
  "Company",
  "Maintenance",
  "Net",
  "Rate",
  "Commission",
  "Company keeps",
] as const;

function MachineSheet() {
  return (
    <>
      <Grid
        caption="One month"
        columns={MACHINE_COLUMNS}
        mark="Average"
        rows={PACES.map(([label, monthly]) => [label, ...machineMonth(monthly)])}
      />
      <Grid
        caption="One year"
        columns={MACHINE_COLUMNS}
        mark="Average"
        rows={PACES.map(([label, monthly]) => [label, ...machineYear(monthly)])}
      />
    </>
  );
}

function BrokerSheet() {
  const rows = PACES.flatMap(([label, monthly]) => {
    const direct = locationEconomics(monthly * 12);
    const broker = brokerMachineYear(monthly);
    return [
      [
        "Direct",
        label,
        money(direct.annualGross),
        money(direct.venue),
        money(0),
        money(direct.company),
        money(direct.maintenance),
        money(direct.pool),
        percent(direct.commission.rate),
        money(direct.commission.fee),
        money(direct.left),
      ],
      [
        "Broker",
        label,
        money(broker.monthlyGross * 12),
        money(broker.venue),
        money(broker.broker),
        money(broker.company),
        money(broker.maintenance),
        money(broker.net),
        percent(broker.rate),
        money(broker.commission),
        money(broker.companyKeeps),
      ],
    ];
  });
  return (
    <Grid
      caption="One year, one booth"
      columns={[
        "Room",
        "Pace",
        "Gross",
        "Venue",
        "Broker",
        "Company",
        "Maintenance",
        "Net",
        "Rate",
        "Commission",
        "Company keeps",
      ]}
      mark="Average"
      markAt={1}
      rows={rows}
    />
  );
}

function phaseTable(monthly: number) {
  const { phases } = buildPlan(monthly);
  const rows = phases.map((phase) => phaseRow(phase));
  const total = phases.reduce(
    (sum, phase) => ({
      placed: sum.placed + phase.placed,
      gross: sum.gross + phase.gross,
      commission: sum.commission + phase.commission,
      managementFee: sum.managementFee + phase.managementFee,
      travel: sum.travel + phase.travel,
      ebitda: sum.ebitda + phase.ebitda,
      companyCash: sum.companyCash + phase.companyCash,
      dreamstateCash: sum.dreamstateCash + phase.dreamstateCash,
    }),
    {
      placed: 0,
      gross: 0,
      commission: 0,
      managementFee: 0,
      travel: 0,
      ebitda: 0,
      companyCash: 0,
      dreamstateCash: 0,
    },
  );
  rows.push([
    "36 months",
    "1–36",
    String(total.placed),
    money(total.gross),
    money(total.commission),
    money(total.managementFee),
    money(total.travel),
    money(total.ebitda),
    money(total.companyCash),
    money(total.dreamstateCash),
  ]);
  return rows;
}

function phaseRow(phase: PhaseRollup): string[] {
  return [
    phase.label,
    `${phase.from}–${phase.to}`,
    String(phase.placed),
    money(phase.gross),
    money(phase.commission),
    money(phase.managementFee),
    money(phase.travel),
    money(phase.ebitda),
    money(phase.companyCash),
    money(phase.dreamstateCash),
  ];
}

const PLAN_COLUMNS = [
  "Phase",
  "Months",
  "Placed",
  "Gross",
  "Commission",
  "Fee",
  "Travel",
  "EBITDA",
  "Company cash",
  "My cash",
] as const;

function PlanSheet() {
  return (
    <>
      <p className="fine">
        {EXISTING_BOOTH_RULE} Gross includes those booths. The commission column does not.{" "}
        {TRAVEL_STIPEND}
      </p>
      <Grid caption={`${money(EVAL_MONTH)} a booth`} columns={PLAN_COLUMNS} rows={phaseTable(EVAL_MONTH)} />
      <Grid caption={`${money(PACE_BASE)} a booth`} columns={PLAN_COLUMNS} rows={phaseTable(PACE_BASE)} />
    </>
  );
}

function YearSheet() {
  const rows = PACES.map(([label, monthly]) => {
    const view = yearThree({ monthlyGrossEach: monthly });
    return [
      label,
      money(monthly),
      money(view.annualGross),
      percent(view.commissionRate),
      money(view.commission),
      money(view.managementFee),
      money(view.overhead),
      money(view.ebitda),
      money(view.enterpriseValue),
      money(view.dreamstate),
      money(view.memoryLane),
    ];
  });
  const loan = yearThree({ monthlyGrossEach: EVAL_MONTH });
  return (
    <>
      <p className="fine">{EQUITY_VESTING}</p>
      <Grid
        caption={`${EXIT_BOOTHS} operating, ${EXIT_BOOTHS - EXISTING_BOOTHS} commissioned, ${MULTIPLE_BASE}×`}
        columns={[
          "Pace",
          "Gross / booth / month",
          "Year gross",
          "Rate",
          "Commission",
          "Fee",
          "City allowance",
          "EBITDA",
          `${MULTIPLE_BASE}×`,
          `Fully vested ${percent(EQUITY_SHARE)}`,
          `Holders ${percent(1 - EQUITY_SHARE)}`,
        ]}
        mark="Average"
        rows={rows}
      />
      <Grid
        caption="Loan on 186 booths and the travel. The pilot is not included."
        columns={["Principal", "From commission", "Company pays", "Interest, 9 months"]}
        rows={[
          [
            money(loan.loanPrincipal),
            money(loan.dreamstateOnLoan),
            money(loan.companyOnLoan),
            money(loan.interestPaid),
          ],
        ]}
      />
    </>
  );
}

function EventsSheet() {
  const show = showEconomics(SHOW);
  return (
    <div className="sheet-grid">
      <Stack
        caption="Rule"
        groups={[
          {
            name: "Guest payments",
            rows: [
              ["Venue", percent(VENUE_SHARE)],
              ["Company", percent(COMPANY_SHARE)],
            ],
          },
          {
            name: "Profit after labor, truck, prints, cards",
            rows: [
              ["I keep", percent(EVENT_PROFIT_SHARE)],
              ["Company", percent(1 - EVENT_PROFIT_SHARE)],
              ["No surplus", "Loss stays with the company"],
            ],
          },
          {
            name: "Same contract",
            rows: [["Not the booth", "Mine"]],
          },
        ]}
      />
      <div>
        <Grid
          caption="Sample show"
          columns={["Input", "Figure"]}
          rows={[
            ["Booths", String(SHOW.booths)],
            ["Days", String(SHOW.days)],
            ["Sessions / booth / day", String(SHOW.sessionsPerBoothPerDay)],
            ["Rental", money(SHOW.rentalFee)],
            ["Grant", money(SHOW.grant)],
            ["Load-in hours", String(SHOW.loadInHours)],
            ["Load-out hours", String(SHOW.loadOutHours)],
            ["Crew / hour", money(SHOW.laborRate)],
            ["Truck days", String(SHOW.truckDays)],
            ["Truck / day", money(SHOW.truckDayRate)],
            ["Outside the booth", money(SHOW.outsideIncome)],
          ]}
        />
        <Grid
          caption="Sample result"
          columns={["Item", "Figure"]}
          rows={[
            ["Guest payments", money(show.sessionGross)],
            ["Venue", money(show.venueOnSessions)],
            ["Company on sessions", money(show.companyOnSessions)],
            ["Labor", money(show.labor)],
            ["Truck", money(show.truck)],
            ["Prints and cards", money(show.prints + show.cards)],
            ["Surplus", money(show.surplus)],
            ["My half", money(show.dreamstateProfit)],
            ["Company half", money(show.companyProfit)],
            ["Outside the booth", money(show.outsideIncome)],
          ]}
        />
      </div>
    </div>
  );
}
