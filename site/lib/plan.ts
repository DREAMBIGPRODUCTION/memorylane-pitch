import {
  CITY_COUNT,
  CITY_OVERHEAD,
  COMPANY_SHARE,
  EVAL_MONTH,
  EXISTING_BOOTHS,
  EXIT_BOOTHS,
  HARD_MONEY_MONTHS_LONG,
  HOLD_MONTHS,
  INSTALL_PER_MACHINE,
  LOAN_RATE,
  MANAGEMENT_FEE_STREAK,
  MANAGEMENT_FEE_TRIGGER,
  NEW_BOOTHS,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  PILOT_END_MONTH,
  TRAVEL_BUILD_MONTHS,
  TRAVEL_SHORT_MONTHS,
  VENUE_SHARE,
  machineNetMonth,
  maintenanceMonth,
  managementFeeFor,
  settleMachine,
  travelInMonth,
} from "@/lib/deal";

export type PhaseId = "short" | "build" | "exit";

export type PlanMonth = {
  month: number;
  phase: PhaseId;
  placed: number;
  earning: number;
  cities: number;
  gross: number;
  venue: number;
  company: number;
  maintenance: number;
  machineNet: number;
  commission: number;
  /** On top of commission. Zero before month 6. */
  managementFee: number;
  /** Drawn with this month's note and spent on travel. Repaid with that note. */
  travel: number;
  overhead: number;
  ebitda: number;
  /** Crew and truck for the machines placed this month. The original four are already in. */
  install: number;
  /** Machines placed this month, plus this month's travel reserve. */
  principalDrawn: number;
  /** Principal balloon paid this month. Zero in a month that only pays interest. */
  principalDue: number;
  dreamstateDue: number;
  companyPrincipalDue: number;
  interest: number;
  dreamstateInterest: number;
  companyInterest: number;
  commissionAfterLoan: number;
  loanCovered: boolean;
  /**
   * Company cash this month. Machine net, minus commission, the management fee, city overhead,
   * install, the full interest, and the full principal balloon.
   * Travel is in the loan, so it is not subtracted here. It comes back inside the balloon.
   * Nothing in the commission pays the note.
   */
  companyCash: number;
  /** Commission, the management fee, and the travel stipend paid this month. The notes are not deducted from commission. */
  dreamstateCash: number;
  /** Company cash plus what I keep. The stipend is included when it is paid, and repaid inside a later balloon. */
  combinedCash: number;
  companyCashRunning: number;
  dreamstateCashRunning: number;
  combinedCashRunning: number;
};

export type PhaseRollup = {
  id: PhaseId;
  label: string;
  from: number;
  to: number;
  placed: number;
  earningAtEnd: number;
  citiesAtEnd: number;
  gross: number;
  venue: number;
  company: number;
  maintenance: number;
  machineNet: number;
  commission: number;
  managementFee: number;
  travel: number;
  overhead: number;
  ebitda: number;
  install: number;
  principal: number;
  dreamstateDue: number;
  companyPrincipalDue: number;
  interest: number;
  dreamstateInterest: number;
  companyInterest: number;
  companyCash: number;
  dreamstateCash: number;
  combinedCash: number;
};

const SHORT_END = TRAVEL_SHORT_MONTHS;
const BUILD_END = TRAVEL_SHORT_MONTHS + TRAVEL_BUILD_MONTHS;

/**
 * New booths placed in each of the 36 months.
 * Pilot: 10 across months 1-2. Wave 1 completion: 20 across months 3-6.
 * National scale-up: the remaining 166 across months 7-24.
 */
function placements(): number[] {
  const placed = Array.from({ length: HOLD_MONTHS }, () => 0);
  const pilotMonths = PILOT_END_MONTH;
  const pilotEach = PILOT_BOOTHS / pilotMonths;
  for (let month = 1; month <= pilotMonths; month += 1) placed[month - 1] = pilotEach;
  const waveMonths = SHORT_END - PILOT_END_MONTH;
  const waveEach = (NEW_BOOTHS - PILOT_BOOTHS) / waveMonths;
  for (let month = PILOT_END_MONTH + 1; month <= SHORT_END; month += 1) placed[month - 1] = waveEach;
  const buildMonths = BUILD_END - SHORT_END;
  const remaining = EXIT_BOOTHS - EXISTING_BOOTHS - NEW_BOOTHS;
  const base = Math.floor(remaining / buildMonths);
  let extra = remaining - base * buildMonths;
  for (let month = SHORT_END + 1; month <= BUILD_END; month += 1) {
    const add = extra > 0 ? 1 : 0;
    extra -= add;
    placed[month - 1] = base + add;
  }
  return placed;
}

/** Machine principal on the note, plus this month's stipend. The pilot is not borrowed. */
function notePrincipal(month: number, count: number): number {
  const machines = month <= PILOT_END_MONTH ? 0 : count * PER_BOOTH_PLAN;
  return machines + travelInMonth(month);
}

function phaseOf(month: number): PhaseId {
  if (month <= SHORT_END) return "short";
  if (month <= BUILD_END) return "build";
  return "exit";
}

/**
 * Commission for one machine placed in `installMonth`. The booths already on the ground are not passed in.
 * Monthly gross picks the rate. The rate is paid on that month's net. Brackets reset each plan year:
 * months 1–12, 13–24, and 25–36.
 */
function commissionByMonth(installMonth: number, monthlyGross: number): number[] {
  const net = machineNetMonth(monthlyGross);
  const fees = Array.from({ length: HOLD_MONTHS }, () => 0);
  const spill: { at: number; fee: number }[] = [];
  for (let year = 0; year < 3; year += 1) {
    const monthsIn = Array.from({ length: 12 }, (_, index) => {
      const month = year * 12 + index + 1;
      return month >= installMonth ? { gross: monthlyGross, net } : { gross: 0, net: 0 };
    });
    const settled = settleMachine(monthsIn);
    for (let index = 0; index < 12; index += 1) {
      fees[year * 12 + index] = settled.months[index]?.fee ?? 0;
    }
    settled.months.slice(12).forEach((month, index) => {
      spill.push({ at: year * 12 + 12 + index, fee: month.fee });
    });
  }
  spill.forEach((item) => {
    if (item.at < fees.length) fees[item.at] += item.fee;
  });
  return fees;
}

export function buildPlan(monthlyGross = EVAL_MONTH): { months: PlanMonth[]; phases: PhaseRollup[] } {
  const grossEach = Number.isFinite(monthlyGross) ? Math.max(0, monthlyGross) : 0;
  const placed = placements();
  const maintEach = maintenanceMonth(grossEach).total;
  const cohorts: { installMonth: number; count: number; fees: number[] }[] = [];
  placed.forEach((count, index) => {
    if (count > 0) {
      cohorts.push({
        installMonth: index + 1,
        count,
        fees: commissionByMonth(index + 1, grossEach),
      });
    }
  });

  const draws = placed.flatMap((count, index) => {
    const month = index + 1;
    const principal = notePrincipal(month, count);
    if (principal <= 0) return [];
    return [
      {
        principal,
        start: month,
        // Nine billing months inclusive: the month-3 draw pays off in month 11.
        end: index + HARD_MONEY_MONTHS_LONG,
      },
    ];
  });

  let earning = EXISTING_BOOTHS;
  let commissionSoFar = 0;
  let dreamstateSoFar = 0;
  let companyCashRunning = 0;
  let dreamstateCashRunning = 0;
  let combinedCashRunning = 0;
  let feeStreak = 0;
  let feeStepped = false;
  const months: PlanMonth[] = placed.map((count, index) => {
    const month = index + 1;
    earning += count;
    const cities = Math.min(CITY_COUNT, Math.max(1, Math.ceil((earning * CITY_COUNT) / EXIT_BOOTHS)));
    const gross = earning * grossEach;
    const venue = gross * VENUE_SHARE;
    const company = gross * COMPANY_SHARE;
    const maintenance = earning * maintEach;
    const machineNet = company - maintenance;
    const commission = cohorts.reduce((sum, cohort) => sum + cohort.fees[index] * cohort.count, 0);
    const overhead = cities * CITY_OVERHEAD;
    const travel = travelInMonth(month);
    const managementFee = managementFeeFor(month, feeStepped);
    const ebitda = machineNet - commission - overhead - managementFee - travel;
    const install = count * INSTALL_PER_MACHINE;
    const open = draws.filter((draw) => month >= draw.start && month <= draw.end);
    const interest = open.reduce((sum, draw) => sum + (draw.principal * LOAN_RATE) / 12, 0);
    const dreamstateInterest = 0;
    const companyInterest = interest;
    const due = draws.find((draw) => draw.end === month);
    const principalDue = due?.principal ?? 0;
    const dreamstatePrincipal = 0;
    const companyPrincipalDue = principalDue;
    const dreamstateDue = dreamstatePrincipal + dreamstateInterest;
    const preFeeCompany =
      machineNet - commission - overhead - install - companyInterest - companyPrincipalDue;
    if (preFeeCompany > MANAGEMENT_FEE_TRIGGER) feeStreak += 1;
    else feeStreak = 0;
    if (feeStreak >= MANAGEMENT_FEE_STREAK) feeStepped = true;
    const companyCash = preFeeCompany - managementFee;
    const dreamstateCash = commission - dreamstateDue + managementFee + travel;
    const combinedCash = machineNet - overhead - install - interest - principalDue + travel;
    commissionSoFar += commission;
    dreamstateSoFar += dreamstateDue;
    companyCashRunning += companyCash;
    dreamstateCashRunning += dreamstateCash;
    combinedCashRunning += combinedCash;
    return {
      month,
      phase: phaseOf(month),
      placed: count,
      earning,
      cities,
      gross,
      venue,
      company,
      maintenance,
      machineNet,
      commission,
      managementFee,
      travel,
      overhead,
      ebitda,
      install,
      principalDrawn: notePrincipal(month, count),
      principalDue,
      dreamstateDue,
      companyPrincipalDue,
      interest,
      dreamstateInterest,
      companyInterest,
      commissionAfterLoan: commissionSoFar - dreamstateSoFar,
      loanCovered: commissionSoFar + 1e-6 >= dreamstateSoFar,
      companyCash,
      dreamstateCash,
      combinedCash,
      companyCashRunning,
      dreamstateCashRunning,
      combinedCashRunning,
    };
  });

  const phaseMarks: { id: PhaseId; label: string; from: number; to: number }[] = [
    { id: "short", label: "Short", from: 1, to: SHORT_END },
    { id: "build", label: "Build", from: SHORT_END + 1, to: BUILD_END },
    { id: "exit", label: "Exit year", from: BUILD_END + 1, to: HOLD_MONTHS },
  ];
  const phases: PhaseRollup[] = phaseMarks.map((phase) => {
    const rows = months.filter((row) => row.phase === phase.id);
    const last = rows[rows.length - 1];
    const sum = (key: keyof PlanMonth) => rows.reduce((total, row) => total + Number(row[key]), 0);
    return {
      id: phase.id,
      label: phase.label,
      from: phase.from,
      to: phase.to,
      placed: sum("placed"),
      earningAtEnd: last.earning,
      citiesAtEnd: last.cities,
      gross: sum("gross"),
      venue: sum("venue"),
      company: sum("company"),
      maintenance: sum("maintenance"),
      machineNet: sum("machineNet"),
      commission: sum("commission"),
      managementFee: sum("managementFee"),
      travel: sum("travel"),
      overhead: sum("overhead"),
      ebitda: sum("ebitda"),
      install: sum("install"),
      principal: sum("principalDrawn"),
      dreamstateDue: sum("dreamstateDue"),
      companyPrincipalDue: sum("companyPrincipalDue"),
      interest: sum("interest"),
      dreamstateInterest: sum("dreamstateInterest"),
      companyInterest: sum("companyInterest"),
      companyCash: sum("companyCash"),
      dreamstateCash: sum("dreamstateCash"),
      combinedCash: sum("combinedCash"),
    };
  });

  return { months, phases };
}
