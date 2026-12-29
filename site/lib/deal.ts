/** Rates, capital, and the floor. The written proposal in docs/proposal.md uses these same figures. */

export const PARTNER = "Dreamstate Ventures Inc.";
export const BRAND = "Memory Lane";
export const NEW_BOOTHS = 30;
export const EXISTING_BOOTHS = 4;
export const EXIT_BOOTHS = 200;
/** Hardware planning allowance for one booth. Not a vendor quote. */
export const BOOTH_COST = 8_000;
export const CAPITAL = NEW_BOOTHS * BOOTH_COST;
export const PER_BOOTH_PLAN = BOOTH_COST;
/** Months 1-2: the Miami pilot. Ten new booths, funded by the owners, not by a note. */
export const PILOT_BOOTHS = 10;
export const PILOT_END_MONTH = 2;
/** Owners pay this. It is not part of the loan. */
export const PILOT_CAPITAL = PILOT_BOOTHS * BOOTH_COST;
/** Minimum average gross target for each Miami pilot booth. */
export const PILOT_MIN_GROSS = 4_000;
export const FLOOR_LOW = 3_000;
export const FLOOR_HIGH = 5_000;
/** Planning cases for a booth's monthly gross. Separate from the $3,000–$5,000 results already on the ground. */
export const PACE_BASE = 4_000;
export const PACE_MID = 8_000;
export const PACE_HIGH = 12_500;
/** Average monthly gross per booth used for the company valuation. */
export const EVAL_MONTH = 5_000;
/** Best month reported at Saratoga, outside the venue deck's first-month figure. */
export const SARATOGA_MONTH = 30_000;
/** First month at Saratoga Race Course, as printed in the Memory Lane venue deck. */
export const SARATOGA_DECK_MONTH = 20_000;
export const SESSION_PRICE = 10;
export const PHOTOS_PER_SESSION = 4;
export const SESSION_SECONDS = 40;
/** Thursday–Sunday, 100 sessions a day, at $10, as the venue deck states the model. */
export const DECK_MODEL_MONTH = 16_000;
/** Old Friend Photo Booth, NYC, cited in the venue deck as a comparable. Not a Memory Lane result. */
export const OLD_FRIEND_MONTH = 44_800;
/**
 * While monthly gross is under $6,000, 15% is paid on up to this much of the machine's net.
 * The rest of that net carries. Carry does not change the rate. Gross does.
 */
export const RATE_LINE_LOW = 4_000;
/** Rate while monthly gross is under the 20% line. Paid on net, up to RATE_LINE_LOW. */
export const RATE_LOW = 0.15;
/** Monthly gross that pays 20% on the whole net, until gross reaches the 30% line. */
export const RATE_LINE_20 = 6_000;
/** Monthly gross of this amount or more pays 30% on the whole net. $12,000 itself is 30%. */
export const RATE_LINE_HIGH = 12_000;
/**
 * The year's gross line for holding 20%. $6,000 × 12.
 * Once a machine's gross for the year has reached this, later months hold 20%
 * even when that month's gross is under $6,000.
 * 30% does not hold. It applies only to a month whose gross is $12,000 or more.
 */
export const RATE_YEAR_20_MONTH = RATE_LINE_20;
export const RATE_YEAR_20 = RATE_YEAR_20_MONTH * 12;

export type Commission = {
  amount: number;
  rate: number;
  fee: number;
  keep: number;
};

/** The rate monthly gross selects. The year's gross, already booked, can hold a later month at 20%. */
export function rateOnGross(gross: number, yearGrossBefore = 0): number {
  const month = Number.isFinite(gross) ? Math.max(0, gross) : 0;
  const year = Number.isFinite(yearGrossBefore) ? Math.max(0, yearGrossBefore) : 0;
  if (month >= RATE_LINE_HIGH) return 0.3;
  if (month >= RATE_LINE_20 || year >= RATE_YEAR_20) return 0.2;
  return month > 0 ? RATE_LOW : 0;
}

/**
 * A single month with no carry and no year behind it.
 * Gross of $12,000 or more is 30%. Gross from $6,000 until $12,000 is 20%. Otherwise 15%.
 * The rate is paid on `net`. While gross is under $6,000, settleMachine pays 15% on up to $4,000 of net.
 */
export function commissionOn(net: number, gross: number): Commission {
  const base = Number.isFinite(net) ? Math.max(0, net) : 0;
  const rate = rateOnGross(gross);
  const fee = base * rate;
  return { amount: base, rate, fee, keep: base - fee };
}

export type MonthPay = {
  month: number;
  /** Machine net earned this month, before last month's carry. */
  net: number;
  carryIn: number;
  /** Monthly base: this month's net plus carry from the month before. */
  base: number;
  rate: number;
  /** Portion of the base paid this month. */
  settled: number;
  fee: number;
  carryOut: number;
  /** Machine net earned from the start of the year through this month. */
  year: number;
  /** Gross collected from the start of the year through this month. This is what holds the rate. */
  yearGross: number;
};

export type MachineYear = {
  months: MonthPay[];
  net: number;
  fee: number;
  /** Rate a later month keeps once the year has reached its bracket. */
  rate: number;
  carry: number;
};

/**
 * 15% while this month's gross is under $6,000 and the year's gross is under $72,000.
 * After the year's gross reaches $72,000, later months hold 20%.
 * The monthly cap at 15% is $4,000 of net. Gross from $6,000 until $12,000 is 20% on the whole net.
 * Gross of $12,000 or more is 30% on the whole net.
 */
export function maintainedBracket(yearGross: number): { rate: number; cap: number } {
  if (yearGross >= RATE_YEAR_20) return { rate: 0.2, cap: Number.POSITIVE_INFINITY };
  return { rate: RATE_LOW, cap: RATE_LINE_LOW };
}

export type SettleOptions = {
  /** Unpaid base from the prior year. Paid at 20% when it was the excess over the year line. */
  openingCarry?: number;
  openingCarryAt20?: boolean;
};

export type SettlementMonth = {
  /** Collected this month. This picks the rate. */
  gross: number;
  /** Machine net this month, before carry. The rate is paid on net plus carry. */
  net: number;
};

/**
 * Commission on one machine, paid monthly.
 * Monthly gross picks the rate. The rate is paid on that machine's net plus any carry.
 * Net is the company's share of what that machine collected, minus that machine's expenses.
 * While gross is under $6,000, 15% is paid on up to $4,000 of the net base and the rest carries.
 * Carry does not raise the rate. Gross from $6,000 until $12,000 pays 20% on the whole net base,
 * including carry. Gross of $12,000 or more pays 30% on the whole net base.
 * Once the year's gross reaches $72,000 ($6,000 × 12), later months hold 20%.
 */
export function settleMachine(
  monthly: readonly SettlementMonth[],
  options: SettleOptions = {},
): MachineYear {
  let yearNet = 0;
  let yearGross = 0;
  let carry = Math.max(0, options.openingCarry ?? 0);
  let carryAt20 = options.openingCarryAt20 === true && carry > 0;
  const months: MonthPay[] = [];

  const push = (gross: number, net: number) => {
    const carryIn = carry;
    const base = net + carryIn;
    const yearGrossBefore = yearGross;
    let rate = RATE_LOW;
    let settled = 0;
    let fee = 0;

    if (gross >= RATE_LINE_HIGH) {
      rate = 0.3;
      settled = base;
      fee = base * rate;
      carry = 0;
      carryAt20 = false;
    } else if (gross >= RATE_LINE_20 || yearGrossBefore >= RATE_YEAR_20) {
      rate = 0.2;
      settled = base;
      fee = base * rate;
      carry = 0;
      carryAt20 = false;
    } else if (carryAt20 && carryIn > 0) {
      const freshSettled = Math.min(net, RATE_LINE_LOW);
      settled = carryIn + freshSettled;
      fee = carryIn * 0.2 + freshSettled * RATE_LOW;
      carry = Math.max(0, net - freshSettled);
      rate = 0.2;
      carryAt20 = carry > 0;
    } else {
      rate = base > 0 ? RATE_LOW : 0;
      settled = Math.min(base, maintainedBracket(yearGrossBefore).cap);
      fee = settled * RATE_LOW;
      carry = base - settled;
      carryAt20 = false;
    }

    yearNet += net;
    yearGross += gross;
    months.push({
      month: months.length + 1,
      net,
      carryIn,
      base,
      rate,
      settled,
      fee,
      carryOut: carry,
      year: yearNet,
      yearGross,
    });
  };

  monthly.forEach((raw) => {
    const gross = Number.isFinite(raw?.gross) ? Math.max(0, raw.gross) : 0;
    const net = Number.isFinite(raw?.net) ? Math.max(0, raw.net) : 0;
    push(gross, net);
  });

  let guard = 0;
  while (carry > 0 && guard < 24) {
    guard += 1;
    push(0, 0);
  }

  const fee = months.reduce((sum, month) => sum + month.fee, 0);
  const net = monthly.reduce(
    (sum, value) => sum + (Number.isFinite(value?.net) ? Math.max(0, value.net) : 0),
    0,
  );
  return {
    months,
    net,
    fee,
    rate: yearGross >= RATE_YEAR_20 ? 0.2 : RATE_LOW,
    carry,
  };
}

/** One machine's net for a month: company 80% of gross, minus that machine's maintenance. */
export function machineNetMonth(monthlyGross: number, serviceReserve = SERVICE_RESERVE): number {
  const gross = Number.isFinite(monthlyGross) ? Math.max(0, monthlyGross) : 0;
  return Math.max(0, gross * COMPANY_SHARE - maintenanceMonth(gross, serviceReserve).total);
}

export type Fleet = {
  booths: number;
  monthlyEach: number;
  capital: number;
  monthly: number;
  annual: number;
  monthsToCapital: number;
  existingMonthly: number;
  existingAnnual: number;
};

export type ExitPath = {
  onGround: number;
  afterRaise: number;
  remaining: number;
  capitalThisRaise: number;
  capitalAfterRaise: number;
  capitalToExit: number;
};

/** Planning path from the booths on the ground to a 200-booth sale. Not a committed raise past the first 30 machines. */
export function exitPath(): ExitPath {
  const onGround = EXISTING_BOOTHS;
  const afterRaise = onGround + NEW_BOOTHS;
  const remaining = EXIT_BOOTHS - afterRaise;
  return {
    onGround,
    afterRaise,
    remaining,
    capitalThisRaise: CAPITAL,
    capitalAfterRaise: remaining * PER_BOOTH_PLAN,
    capitalToExit: (EXIT_BOOTHS - onGround) * PER_BOOTH_PLAN,
  };
}

export function fleetGross(booths: number, monthlyEach: number): Fleet {
  const count = Number.isFinite(booths) ? Math.max(0, Math.round(booths)) : 0;
  const each = Number.isFinite(monthlyEach) ? Math.max(0, monthlyEach) : 0;
  const monthly = count * each;
  const annual = monthly * 12;
  const capital = count * PER_BOOTH_PLAN;
  const existingMonthly = EXISTING_BOOTHS * each;
  return {
    booths: count,
    monthlyEach: each,
    capital,
    monthly,
    annual,
    monthsToCapital: monthly > 0 ? capital / monthly : Number.POSITIVE_INFINITY,
    existingMonthly,
    existingAnnual: existingMonthly * 12,
  };
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const EQUITY_SHARE = 0.2;
export const COMPANY_SHARE = 0.8;
export const VENUE_SHARE = 0.2;
/**
 * A room an outside broker opens. The broker's 8% comes off gross as it is collected.
 * 75 + 17 + 8 = 100. Direct rooms Dreamstate opens stay on the 80/20 split.
 */
export const BROKER_COMPANY_SHARE = 0.75;
export const BROKER_VENUE_SHARE = 0.17;
export const BROKER_SHARE = 0.08;
/** Dreamstate's half of the profit on a temporary photobooth install. The company keeps the other half. */
export const EVENT_PROFIT_SHARE = 0.5;
/** Dye-sub prints commonly land around $0.10–$0.25 each. Planning figure, not a Memory Lane invoice. */
export const PRINT_COST = 0.2;
/** Card processing, planning figure. */
export const CARD_FEE = 0.03;
/** Parts, a service visit, and power, per booth per month. Planning figure. */
export const SERVICE_RESERVE = 75;
export const CITY_COUNT = 11;
/** Standing city management, per city per month. The broker's 8% and event labor sit outside this. */
export const CITY_OVERHEAD = 3_000;
/**
 * Travel stipend paid to Dreamstate, drawn inside the notes, never from commission.
 * Months 1-2, the Miami pilot: $0. Months 3-6: $4,000. Months 7-24: $8,000. Then $0.
 */
export const TRAVEL_SHORT_MONTH = 4_000;
export const TRAVEL_SHORT_MONTHS = 6;
export const TRAVEL_BUILD_MONTH = 8_000;
export const TRAVEL_BUILD_MONTHS = 18;
export const TRAVEL_ON_FIRST = TRAVEL_SHORT_MONTH * (TRAVEL_SHORT_MONTHS - PILOT_END_MONTH);
export const TRAVEL_ON_BUILD = TRAVEL_BUILD_MONTH * TRAVEL_BUILD_MONTHS;
export const TRAVEL_RESERVE = TRAVEL_ON_FIRST + TRAVEL_ON_BUILD;
/** New booths on the notes. The Miami pilot is not one of them. */
export const LOAN_BOOTHS = EXIT_BOOTHS - EXISTING_BOOTHS - PILOT_BOOTHS;
export const LOAN_MACHINES = LOAN_BOOTHS * BOOTH_COST;
/** 186 booths at $8,000, plus the $160,000 travel stipend. */
export const LOAN_PRINCIPAL = LOAN_MACHINES + TRAVEL_RESERVE;
/** Earlier all-loan reading, pilot included. A footnote, not the note. */
export const PRIOR_ALL_LOAN = (EXIT_BOOTHS - EXISTING_BOOTHS) * BOOTH_COST + TRAVEL_RESERVE;
/** Months 3-6: the other 20 machines, plus the stipend in that window. */
export const WAVE_LOAN_MACHINES = (NEW_BOOTHS - PILOT_BOOTHS) * BOOTH_COST;
export const WAVE_LOAN_PRINCIPAL = WAVE_LOAN_MACHINES + TRAVEL_ON_FIRST;
/** First month that draws a note. The pilot months do not. */
export const FIRST_LOAN_MONTH = PILOT_END_MONTH + 1;
/** Last placement month. Its note is the last one. */
export const LAST_DRAW_MONTH = TRAVEL_SHORT_MONTHS + TRAVEL_BUILD_MONTHS;

/**
 * Paid to Dreamstate on top of commission, from the month the first 30 booths are in.
 * Steps up once company cash, before this fee, has cleared the trigger for three months.
 * The step does not reverse.
 */
export const MANAGEMENT_FEE = 12_500;
export const MANAGEMENT_FEE_STEP = 18_000;
export const MANAGEMENT_FEE_START = 6;
export const MANAGEMENT_FEE_TRIGGER = 200_000;
export const MANAGEMENT_FEE_STREAK = 3;

/** Travel stipend drawn on this month's note and paid to Dreamstate. Zero in the pilot and after month 24. */
export function travelInMonth(month: number): number {
  if (month > PILOT_END_MONTH && month <= TRAVEL_SHORT_MONTHS) return TRAVEL_SHORT_MONTH;
  if (month > TRAVEL_SHORT_MONTHS && month <= TRAVEL_SHORT_MONTHS + TRAVEL_BUILD_MONTHS) {
    return TRAVEL_BUILD_MONTH;
  }
  return 0;
}

/** Fee for this month. `stepped` is true once three prior trigger months have already landed. */
export function managementFeeFor(month: number, stepped: boolean): number {
  if (month < MANAGEMENT_FEE_START) return 0;
  return stepped ? MANAGEMENT_FEE_STEP : MANAGEMENT_FEE;
}
export const HOLD_YEARS = 3;
export const HOLD_MONTHS = 36;
/**
 * One permanent install day. A crew of two is $500. The truck rental is $200.
 * Three machines go in that day, so a machine is $700 / 3, about $233.
 * The four booths already on the ground are not installed again.
 * This is cash on the day. It is not taken out of the booth allowance, and it is not an event truck.
 */
export const INSTALL_CREW = 500;
export const INSTALL_TRUCK = 200;
export const INSTALL_DAY = INSTALL_CREW + INSTALL_TRUCK;
export const MACHINES_PER_INSTALL_DAY = 3;
export const INSTALL_PER_MACHINE = INSTALL_DAY / MACHINES_PER_INSTALL_DAY;

/** Current hard-money planning rate. Not a quoted note. */
export const LOAN_RATE = 0.14;
/** Hard money is interest-only and paid off inside this window. */
export const HARD_MONEY_MONTHS_SHORT = 6;
export const HARD_MONEY_MONTHS_LONG = 9;

/**
 * Payoff month for a note drawn in `drawMonth`.
 * Nine billing months inclusive: a month-3 draw pays off in month 11.
 * The short window uses the same count: that month-3 draw pays off in month 8.
 */
export function loanPayoffMonth(drawMonth: number, termMonths = HARD_MONEY_MONTHS_LONG): number {
  return drawMonth + termMonths - 1;
}

/** Kept for the amortizing helper. The proposal uses the hard-money window above. */
export const LOAN_TERM_MONTHS = 60;
export const MULTIPLE_LOW = 3;
export const MULTIPLE_BASE = 4;
export const MULTIPLE_HIGH = 5;
export const DEPRECIATION_YEARS = 5;

export type Maintenance = {
  prints: number;
  cards: number;
  service: number;
  total: number;
};

/** One booth, one month. Prints scale with sessions. Service reserve does not. */
export function maintenanceMonth(
  monthlyGross: number,
  serviceReserve = SERVICE_RESERVE,
): Maintenance {
  const gross = Number.isFinite(monthlyGross) ? Math.max(0, monthlyGross) : 0;
  const sessions = gross / SESSION_PRICE;
  const prints = sessions * PHOTOS_PER_SESSION * PRINT_COST;
  const cards = gross * CARD_FEE;
  const service = Math.max(0, serviceReserve);
  return { prints, cards, service, total: prints + cards + service };
}

/** Interest on an interest-only hard-money note held for `months`. */
export function hardMoneyInterest(principal: number, annualRate: number, months: number): number {
  const amount = Number.isFinite(principal) ? Math.max(0, principal) : 0;
  const rate = Number.isFinite(annualRate) ? Math.max(0, annualRate) : 0;
  const held = Number.isFinite(months) ? Math.max(0, months) : 0;
  return amount * rate * (held / 12);
}

/**
 * Remaining principal on a fully amortizing loan after `elapsed` months.
 * The proposal does not use this. Hard money is paid off in 6 to 9 months.
 * Zero interest pays the principal down in equal parts.
 */
export function loanBalance(
  principal: number,
  annualRate: number,
  termMonths: number,
  elapsedMonths: number,
): { payment: number; balance: number; interestPaid: number; principalPaid: number } {
  const principalSafe = Number.isFinite(principal) ? Math.max(0, principal) : 0;
  const term = Math.max(1, Math.round(termMonths));
  const elapsed = Math.min(term, Math.max(0, Math.round(elapsedMonths)));
  const rate = Number.isFinite(annualRate) ? Math.max(0, annualRate) : 0;
  if (principalSafe === 0) {
    return { payment: 0, balance: 0, interestPaid: 0, principalPaid: 0 };
  }
  if (rate === 0) {
    const principalPaid = (principalSafe * elapsed) / term;
    return {
      payment: principalSafe / term,
      balance: principalSafe - principalPaid,
      interestPaid: 0,
      principalPaid,
    };
  }
  const r = rate / 12;
  const growth = (1 + r) ** term;
  const payment = (principalSafe * r * growth) / (growth - 1);
  const balance =
    elapsed === 0
      ? principalSafe
      : (principalSafe * (growth - (1 + r) ** elapsed)) / (growth - 1);
  const principalPaid = principalSafe - balance;
  const interestPaid = payment * elapsed - principalPaid;
  return { payment, balance: Math.max(0, balance), interestPaid, principalPaid };
}

export type LocationEconomics = {
  annualGross: number;
  venue: number;
  company: number;
  maintenance: number;
  /** Machine net for the year. This is the sum of the monthly bases before carry timing. */
  pool: number;
  commission: Commission;
  /** Company share after maintenance and the year's commission. City overhead is not in this figure. */
  left: number;
  year: MachineYear;
};

/**
 * One machine, twelve even months, on the direct 80/20 split.
 * Monthly gross picks the rate. Commission is paid on that month's net.
 */
export function locationEconomics(
  annualGross: number,
  serviceReserve = SERVICE_RESERVE,
): LocationEconomics {
  const gross = Number.isFinite(annualGross) ? Math.max(0, annualGross) : 0;
  const monthlyGross = gross / 12;
  const net = machineNetMonth(monthlyGross, serviceReserve);
  const year = settleMachine(Array.from({ length: 12 }, () => ({ gross: monthlyGross, net })));
  const venue = gross * VENUE_SHARE;
  const company = gross * COMPANY_SHARE;
  const maintenance = maintenanceMonth(monthlyGross, serviceReserve).total * 12;
  const monthRate = year.months[0]?.rate ?? year.rate;
  return {
    annualGross: gross,
    venue,
    company,
    maintenance,
    pool: year.net,
    commission: { amount: year.net, rate: monthRate, fee: year.fee, keep: year.net - year.fee },
    left: year.net - year.fee,
    year,
  };
}

export type BrokerMachine = {
  monthlyGross: number;
  venue: number;
  broker: number;
  company: number;
  maintenance: number;
  /** Company share minus maintenance, for the year. */
  net: number;
  commission: number;
  rate: number;
  /** Company share after maintenance and commission. The broker's 8% is already out of company. */
  companyKeeps: number;
};

/**
 * One machine an outside broker opened, twelve even months.
 * Gross splits 75% company, 17% venue, 8% broker. The 8% is paid as the booth collects.
 * Commission is still paid on the company's net, and monthly gross still picks that rate.
 */
export function brokerMachineYear(
  monthlyGross: number,
  serviceReserve = SERVICE_RESERVE,
): BrokerMachine {
  const gross = Number.isFinite(monthlyGross) ? Math.max(0, monthlyGross) : 0;
  const maintenanceMonthTotal = maintenanceMonth(gross, serviceReserve).total;
  const net = Math.max(0, gross * BROKER_COMPANY_SHARE - maintenanceMonthTotal);
  const year = settleMachine(Array.from({ length: 12 }, () => ({ gross, net })));
  const company = gross * BROKER_COMPANY_SHARE * 12;
  return {
    monthlyGross: gross,
    venue: gross * BROKER_VENUE_SHARE * 12,
    broker: gross * BROKER_SHARE * 12,
    company,
    maintenance: maintenanceMonthTotal * 12,
    net: net * 12,
    commission: year.fee,
    rate: year.months[0]?.rate ?? year.rate,
    companyKeeps: net * 12 - year.fee,
  };
}

export type BoothFunding = {
  booths: number;
  /** Planning value of these booths. Same allowance as the loan principal. */
  value: number;
  /** Nothing is taken from commission. The company pays the notes. */
  dreamstate: number;
  /** The company pays the whole machine allowance. Interest is paid by the company too. */
  company: number;
};

/**
 * The company pays the hard-money notes. Commission is not a source of principal or interest.
 * Dreamstate's 20% is equity. It is not a share of the loan, and paying the notes does not change it.
 * The loan is interest-bearing debt. It does not take equity.
 */
export function boothFunding(booths: number): BoothFunding {
  const count = Number.isFinite(booths) ? Math.max(0, Math.round(booths)) : 0;
  const value = count * PER_BOOTH_PLAN;
  return { booths: count, value, dreamstate: 0, company: value };
}

export type YearThree = {
  booths: number;
  monthlyGrossEach: number;
  annualGross: number;
  venue: number;
  company: number;
  maintenance: number;
  overhead: number;
  pool: number;
  /** Booths this agreement commissions. The original four are outside it. */
  commissionedBooths: number;
  commissionRate: number;
  commission: number;
  /** Management fee for the exit year. On top of commission. */
  managementFee: number;
  ebitda: number;
  multiple: number;
  enterpriseValue: number;
  loanPrincipal: number;
  /** Principal taken from commission. Zero: the company pays the notes. */
  dreamstateOnLoan: number;
  /** Notes plus the travel reserve. The pilot is not in this. The company pays it, and the interest. */
  companyOnLoan: number;
  /** Interest-only monthly cost at the hard-money rate. */
  loanPayment: number;
  /** Balance at the sale. Zero: a 6-to-9-month note is retired before month 36. */
  loanPayoff: number;
  /** Interest if the principal is outstanding for the long end of the window. */
  interestPaid: number;
  /** Interest if the principal is outstanding for the short end of the window. */
  interestShort: number;
  /** Principal due when the hard-money note pays off. */
  balloonPayoff: number;
  equityValue: number;
  dreamstate: number;
  memoryLane: number;
  replacementCost: number;
  bookValue: number;
};

/**
 * Exit-year run rate: 200 booths in place for the year being valued.
 * The original four keep operating for the company and are outside this agreement, so they are not commissioned.
 * Each placed machine is commissioned on its own monthly net. Monthly gross picks the rate.
 * City overhead and the management fee come off EBITDA, not off that net.
 * EBITDA here is after venue share, maintenance, monthly commission, the city allowance, and the fee.
 * The travel reserve is in the loan, not in this year's EBITDA. The multiple is a planning factor, not an offer.
 */
export function yearThree(input: {
  monthlyGrossEach: number;
  multiple?: number;
  serviceReserve?: number;
  cityOverhead?: number;
  annualRate?: number;
  booths?: number;
}): YearThree {
  const booths = input.booths ?? EXIT_BOOTHS;
  const monthlyGrossEach = Math.max(0, input.monthlyGrossEach);
  const multiple = input.multiple ?? MULTIPLE_BASE;
  const serviceReserve = input.serviceReserve ?? SERVICE_RESERVE;
  const cityOverhead = input.cityOverhead ?? CITY_OVERHEAD;
  const annualRate = input.annualRate ?? LOAN_RATE;
  const annualGrossEach = monthlyGrossEach * 12;
  const overhead = cityOverhead * CITY_COUNT * 12;
  const companyEach = annualGrossEach * COMPANY_SHARE;
  const maintenanceEach = maintenanceMonth(monthlyGrossEach, serviceReserve).total * 12;
  const monthlyNet = machineNetMonth(monthlyGrossEach, serviceReserve);
  const machine = settleMachine(
    Array.from({ length: 12 }, () => ({ gross: monthlyGrossEach, net: monthlyNet })),
  );
  const commissionedBooths = Math.max(0, booths - EXISTING_BOOTHS);
  const pool = machine.net * booths;
  const commission = machine.fee * commissionedBooths;
  const steadyPreFee = pool / 12 - commission / 12 - overhead / 12;
  const managementFee =
    (steadyPreFee > MANAGEMENT_FEE_TRIGGER ? MANAGEMENT_FEE_STEP : MANAGEMENT_FEE) * 12;
  const ebitda = pool - overhead - commission - managementFee;
  const enterpriseValue = ebitda * multiple;
  const travelReserve = booths === EXIT_BOOTHS ? TRAVEL_RESERVE : 0;
  const loanedBooths = Math.max(0, booths - EXISTING_BOOTHS - PILOT_BOOTHS);
  const loanPrincipal = loanedBooths * PER_BOOTH_PLAN + travelReserve;
  const monthlyInterest = (loanPrincipal * annualRate) / 12;
  const interestShort = hardMoneyInterest(loanPrincipal, annualRate, HARD_MONEY_MONTHS_SHORT);
  const interestLong = hardMoneyInterest(loanPrincipal, annualRate, HARD_MONEY_MONTHS_LONG);
  const loanPayoff = 0;
  const equityValue = enterpriseValue - loanPayoff;
  const replacementCost = booths * PER_BOOTH_PLAN;
  const averageAgeYears = HOLD_YEARS / 2;
  const bookValue =
    replacementCost * Math.max(0, (DEPRECIATION_YEARS - averageAgeYears) / DEPRECIATION_YEARS);
  return {
    booths,
    monthlyGrossEach,
    annualGross: annualGrossEach * booths,
    venue: annualGrossEach * VENUE_SHARE * booths,
    company: companyEach * booths,
    maintenance: maintenanceEach * booths,
    overhead,
    pool,
    commissionedBooths,
    commissionRate: machine.months[0]?.rate ?? machine.rate,
    commission,
    managementFee,
    ebitda,
    multiple,
    enterpriseValue,
    loanPrincipal,
    dreamstateOnLoan: 0,
    companyOnLoan: loanPrincipal,
    loanPayment: monthlyInterest,
    loanPayoff,
    interestPaid: interestLong,
    interestShort,
    balloonPayoff: loanPrincipal,
    equityValue,
    dreamstate: equityValue * EQUITY_SHARE,
    memoryLane: equityValue * (1 - EQUITY_SHARE),
    replacementCost,
    bookValue,
  };
}

export function money(value: number): string {
  if (!Number.isFinite(value)) return "n/a";
  return usd.format(Math.round(value));
}

export function percent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

export function months(value: number): string {
  if (!Number.isFinite(value)) return "n/a";
  const rounded = Math.round(value * 10) / 10;
  const text = Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1);
  return `${text} ${rounded === 1 ? "month" : "months"}`;
}
