import { writeFileSync } from "node:fs";
import { buildPlan } from "@/lib/plan";
import {
  BOOTH_COST,
  CAPITAL,
  FIRST_LOAN_MONTH,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  LOAN_MACHINES,
  LOAN_PRINCIPAL,
  LOAN_RATE,
  MANAGEMENT_FEE_STEP,
  NEW_BOOTHS,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  PILOT_CAPITAL,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_RESERVE,
  WAVE_LOAN_PRINCIPAL,
  loanPayoffMonth,
  EXISTING_BOOTHS,
  EXIT_BOOTHS,
  PACE_BASE,
  EVAL_MONTH,
  PACE_HIGH,
  PACE_MID,
  hardMoneyInterest,
  travelInMonth,
  yearThree,
} from "@/lib/deal";

function pack(monthly: number) {
  const plan = buildPlan(monthly);
  const view = yearThree({ monthlyGrossEach: monthly });
  const step = plan.months.find((row) => row.managementFee === MANAGEMENT_FEE_STEP)?.month ?? null;
  return { months: plan.months, phases: plan.phases, year: view, feeStepMonth: step };
}

const evalPack = pack(EVAL_MONTH);
const lowPack = pack(PACE_BASE);
const placed = EXIT_BOOTHS - EXISTING_BOOTHS;
const machines = placed * PER_BOOTH_PLAN;
const principal = LOAN_PRINCIPAL;
const wavePrincipal = WAVE_LOAN_PRINCIPAL;
const interestLong = hardMoneyInterest(principal, LOAN_RATE, HARD_MONEY_MONTHS_LONG);
const interestShort = hardMoneyInterest(principal, LOAN_RATE, HARD_MONEY_MONTHS_SHORT);
const waveInterest = hardMoneyInterest(wavePrincipal, LOAN_RATE, HARD_MONEY_MONTHS_LONG);

function sum<T extends object>(rows: T[], key: keyof T): number {
  return rows.reduce((total, row) => total + Number(row[key]), 0);
}

const checks: [string, number, number][] = [
  ["booth", BOOTH_COST, 8_000],
  ["capital", CAPITAL, 240_000],
  ["travel first", TRAVEL_ON_FIRST, 16_000],
  ["travel build", TRAVEL_ON_BUILD, 144_000],
  ["travel reserve", TRAVEL_RESERVE, 160_000],
  ["machines", machines, 1_568_000],
  ["loan machines", LOAN_MACHINES, 1_488_000],
  ["principal", principal, 1_648_000],
  ["interest 9", interestLong, 173_040],
  ["interest 6", interestShort, 115_360],
  ["wave principal", wavePrincipal, 176_000],
  ["wave interest", waveInterest, 18_480],
  ["pilot machines", PILOT_CAPITAL, 80_000],
  ["travel m1", travelInMonth(1), 0],
  ["travel m2", travelInMonth(2), 0],
  ["travel m3", travelInMonth(3), 4_000],
  ["travel m6", travelInMonth(6), 4_000],
  ["travel m7", travelInMonth(7), 8_000],
  ["travel m24", travelInMonth(24), 8_000],
  ["travel m25", travelInMonth(25), 0],
  ["drawn", sum(evalPack.months, "principalDrawn"), 1_648_000],
  ["interest sum", sum(evalPack.months, "interest"), 173_040],
  ["year principal", evalPack.year.loanPrincipal, 1_648_000],
  ["year interest", evalPack.year.interestPaid, 173_040],
  ["year interest short", evalPack.year.interestShort, 115_360],
];

const problems = checks.filter(([, actual, expected]) => Math.abs(actual - expected) > 0.02);
if (problems.length) {
  for (const [name, actual, expected] of problems) {
    console.error(`FAIL ${name}: ${actual} expected ${expected}`);
  }
  process.exit(1);
}

const month1 = evalPack.months[0];
const month9 = evalPack.months[8];
if (month1.placed !== 5 || month1.travel !== 0 || month1.principalDrawn !== 0) {
  console.error("FAIL month 1 draw", month1);
  process.exit(1);
}
const firstPayoff = evalPack.months[loanPayoffMonth(FIRST_LOAN_MONTH) - 1];
if (firstPayoff.principalDue !== 44_000) {
  console.error("FAIL first note payoff", firstPayoff.month, firstPayoff.principalDue);
  process.exit(1);
}
if (month9.principalDue !== 0) {
  console.error("FAIL month 9 still has a pilot note", month9.principalDue);
  process.exit(1);
}
if (evalPack.months.slice(0, 6).some((row) => row.placed !== 5)) {
  console.error("FAIL wave 1 pace");
  process.exit(1);
}
if (sum(evalPack.months, "placed") !== placed || sum(evalPack.phases, "placed") !== placed) {
  console.error("FAIL placed count");
  process.exit(1);
}

const band = [3, 4, 5].map((multiple) => {
  const view = yearThree({ monthlyGrossEach: EVAL_MONTH, multiple });
  return {
    multiple,
    ev: view.enterpriseValue,
    dreamstate: view.dreamstate,
    memoryLane: view.memoryLane,
    ebitda: view.ebitda,
  };
});

const payload = {
  checks: Object.fromEntries(checks.map(([name, actual]) => [name, actual])),
  eval: evalPack,
  low: lowPack,
  mid: yearThree({ monthlyGrossEach: PACE_MID }),
  high: yearThree({ monthlyGrossEach: PACE_HIGH }),
  band,
  wave: { placed: NEW_BOOTHS },
};

writeFileSync("/tmp/proposal-data.json", JSON.stringify(payload));
const ebitda = sum(evalPack.months, "ebitda");
const company = sum(evalPack.months, "companyCash");
const mine = sum(evalPack.months, "dreamstateCash");
const lowCompany = sum(lowPack.months, "companyCash");
const lowMine = sum(lowPack.months, "dreamstateCash");
console.log(
  JSON.stringify(
    {
      ok: true,
      feeStep: evalPack.feeStepMonth,
      lowFeeStep: lowPack.feeStepMonth,
      ebitda,
      company,
      mine,
      lowCompany,
      lowMine,
      commission: sum(evalPack.months, "commission"),
      fee: sum(evalPack.months, "managementFee"),
      exitEbitda: evalPack.year.ebitda,
    },
    null,
    2,
  ),
);
