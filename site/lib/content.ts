import {
  CAPITAL,
  EQUITY_SHARE,
  EXISTING_BOOTHS,
  EXIT_BOOTHS,
  FIRST_LOAN_MONTH,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  LAST_DRAW_MONTH,
  LOAN_BOOTHS,
  LOAN_MACHINES,
  LOAN_PRINCIPAL,
  NEW_BOOTHS,
  PARTNER,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  PILOT_CAPITAL,
  PILOT_END_MONTH,
  PILOT_MIN_GROSS,
  PRIOR_ALL_LOAN,
  TRAVEL_BUILD_MONTH,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_RESERVE,
  TRAVEL_SHORT_MONTH,
  WAVE_LOAN_PRINCIPAL,
  loanPayoffMonth,
  money,
  percent,
} from "@/lib/deal";

/** Commission stays with Phil. Equity includes the four. Relocation stays open. */
export const EXISTING_BOOTH_RULE = `The ${EXISTING_BOOTHS} booths already on the ground are outside this agreement. I did not place them, so the commission on them stays with you. They remain in the company, and the ${percent(EQUITY_SHARE)} covers the whole company, including those ${EXISTING_BOOTHS}. They stay open to relocation if there is a better plan and they are underperforming or resources are lacking, as long as any cancellation stays within the venue contract's bounds.`;

/** Pilot, then the rest of Wave 1, then the national count. Supply gates every placement. */
export const WAVE_ONE = `Months 1 and 2 are the ${PILOT_BOOTHS}-booth Miami pilot, placed within 45 to 60 days. Memory Lane's owners fund those booths personally, ${money(PILOT_CAPITAL)}, and that money is not a loan. Each pilot booth has a ${money(PILOT_MIN_GROSS)} a month minimum average gross target, and that window holds only if Memory Lane supplies the ${PILOT_BOOTHS} booths. I can move an underperforming booth to a stronger site you have approved. Months 3 through 6 place the next ${NEW_BOOTHS - PILOT_BOOTHS} booths, so ${NEW_BOOTHS} new booths and ${EXISTING_BOOTHS + NEW_BOOTHS} total are in by month 6. Months 7 through 24 place the final ${EXIT_BOOTHS - EXISTING_BOOTHS - NEW_BOOTHS} booths, reaching ${EXIT_BOOTHS - EXISTING_BOOTHS} new and ${EXIT_BOOTHS} total, including the ${EXISTING_BOOTHS} already on the ground. Every placement in that schedule depends on the booths being supplied in time. A site you decline in writing is not a missed placement. Once the Miami pilot proves out, the agreement continues through the remaining ${NEW_BOOTHS - PILOT_BOOTHS} booths of Wave 1 and the rollout to ${EXIT_BOOTHS}.`;

/** Not granted at signing. Earned tranches lock. A sale or an early exit accelerates the rest. */
export const EQUITY_VESTING = `The ${percent(EQUITY_SHARE)} is not granted at signing. It vests as the booths land. 5% vests at ${NEW_BOOTHS} new booths, the month-6 gate: the ${PILOT_BOOTHS} Miami pilot booths plus the other ${NEW_BOOTHS - PILOT_BOOTHS} in months 1 through 6. Another 7.5% vests at 100 total booths, which is 12.5% vested. The last 7.5% vests at ${EXIT_BOOTHS} total booths, the full ${percent(EQUITY_SHARE)}. Once a milestone is hit, that tranche is earned and locked. It is not forfeited, and there is no clawback. A sale or an early exit accelerates any unvested remainder in full. The ${percent(EQUITY_SHARE)} is equity in the whole company, including the ${EXISTING_BOOTHS} booths already on the ground. Memory Lane holders keep the rest. The stake is not sold to fund booths. Paying the notes does not vest a tranche and does not unwind one that has vested. Commission during the hold is separate from the equity.`;

/** Paid to Dreamstate from the notes, starting the month after the pilot. */
export const TRAVEL_STIPEND = `The travel stipend is ${money(0)} a month in months 1 and 2, while the ${PILOT_BOOTHS}-booth Miami pilot is placed. It starts after the pilot is placed: ${money(TRAVEL_SHORT_MONTH)} a month in months 3 through 6 (${money(TRAVEL_ON_FIRST)} in that window) and ${money(TRAVEL_BUILD_MONTH)} a month in months 7 through 24 (${money(TRAVEL_ON_BUILD)}). Months 25 through 36 are ${money(0)}. The reserve across 36 months is ${money(TRAVEL_RESERVE)}. The company pays 100% of it. It is never taken from commission. It is drawn inside the monthly notes starting in month 3, and it is paid to ${PARTNER} on the 1st of each of those months, or with that month's draw.`;

export const LOAN_BILLING = `Each note runs for ${HARD_MONEY_MONTHS_LONG} billing months, counted inclusively. The first note is the month-${FIRST_LOAN_MONTH} draw, and it pays off in month ${loanPayoffMonth(FIRST_LOAN_MONTH)}. The month-${LAST_DRAW_MONTH} draw pays off in month ${loanPayoffMonth(LAST_DRAW_MONTH)}. A ${HARD_MONEY_MONTHS_SHORT}-month payoff is the short end of the same window, so the month-${FIRST_LOAN_MONTH} draw would pay off in month ${loanPayoffMonth(FIRST_LOAN_MONTH, HARD_MONEY_MONTHS_SHORT)}.`;

export const LOAN_NOTE = `The notes are ${money(LOAN_PRINCIPAL)}: ${LOAN_BOOTHS} booths at ${money(PER_BOOTH_PLAN)} (${money(LOAN_MACHINES)}) plus ${money(TRAVEL_RESERVE)} of travel. The ${PILOT_BOOTHS}-booth Miami pilot, ${money(PILOT_CAPITAL)}, is funded by Memory Lane's owners and is not in that principal. If the pilot had been borrowed with the rest, the notes would have been ${money(PRIOR_ALL_LOAN)}.`;

export const PRETAX_NOTE = "All revenue, EBITDA, and cash figures are shown pre-tax.";

export const nav = [
  { id: "offer", n: "01", label: "Offer" },
  { id: "booth", n: "02", label: "Booth" },
  { id: "work", n: "03", label: "Work" },
  { id: "gate", n: "04", label: "Gate" },
  { id: "rates", n: "05", label: "Rates" },
  { id: "dollars", n: "06", label: "Dollars" },
  { id: "path", n: "07", label: "Path" },
  { id: "terms", n: "08", label: "Terms" },
  { id: "raise", n: "09", label: "Build" },
  { id: "year3", n: "10", label: "Year 3" },
  { id: "cities", n: "11", label: "Cities" },
  { id: "next", n: "12", label: "Next" },
] as const;

export type City = { name: string; note: string };

export const cities: readonly City[] = [
  {
    name: "Miami",
    note: "I have produced events here. Nightlife, and a long festival calendar.",
  },
  {
    name: "Los Angeles",
    note: "Premieres, brand pop-ups, and a season that runs most of the year.",
  },
  {
    name: "Las Vegas",
    note: "Conventions and residencies. Heavy footfall on the nights that matter.",
  },
  {
    name: "Salt Lake City",
    note: "A tighter market. Seasonal peaks and events, used with a light hand.",
  },
  {
    name: "New York City",
    note: "Density. A few rooms that earn beat a dozen that do not.",
  },
  {
    name: "Houston",
    note: "Conventions, a long event calendar, and large private nights.",
  },
  {
    name: "Dallas",
    note: "Corporate and social bookings, year-round.",
  },
  {
    name: "Austin",
    note: "Festivals and brand weeks, past a single weekend.",
  },
  {
    name: "New Orleans",
    note: "A festival city. The tourist calendar does not stop for the heat.",
  },
  {
    name: "Nashville",
    note: "Broadway nights, and a festival circuit around them.",
  },
  {
    name: "Washington, D.C.",
    note: "Galas, conventions, and a formal calendar.",
  },
];

export const terms: readonly { label: string; body: string }[] = [
  {
    label: "Parties",
    body: "Phil Tchahey, for Memory Lane, and Dreamstate Ventures Inc.",
  },
  {
    label: "Aim",
    body: "Build Memory Lane to about 200 self-service photo booths, then sell the company. I am the operating partner on that path.",
  },
  {
    label: "What I do",
    body: "Logistics. Manufacturing and custom experiences when a room needs more than the standard booth. City management for booths that stay. A temporary photobooth install splits its profit 50/50. Anything in that contract that is not the booth is my income. An outside broker is paid 8% of that machine's gross, off the top, as the booth collects. That 8% is not taken from my commission.",
  },
  {
    label: "The booth",
    body: "Memory Lane stays the product: walk up, tap to pay, four vintage-style photos in about forty seconds, at $10 a session. The booth runs itself once it is in. The teams place it, move it, and supply it.",
  },
  {
    label: "Rate",
    body: "Monthly gross sets the rate. The rate is paid on that machine's net: the company's share minus that machine's expenses, plus any carry. Gross under $6,000 pays 15% on up to $4,000 of the net, and the rest carries. Carry does not raise the rate. Gross from $6,000 until $12,000 pays 20% on the whole net. Gross of $12,000 or more pays 30% on the whole net. Once the year's gross reaches $72,000, which is $6,000 × 12, later months hold 20%, unless that month is itself at $12,000 or more. A month at the 30% line stays at 30%.",
  },
  {
    label: "Location split",
    body: "The company keeps 80% of what a location collects. The venue keeps 20%. This split is separate from the equity.",
  },
  {
    label: "Base",
    body: "The base is monthly, and it is what the rate is paid on. On a direct room, machine net is the company's 80% of what that machine collected, minus that machine's maintenance. On a room an outside broker opened, machine net is the company's 75%, minus that machine's maintenance. The broker's 8% is already out. Carry from the prior month is added. City-team overhead and the management fee are not part of the base. Each machine is commissioned on its own. Monthly gross, not the base, sets the rate.",
  },
  {
    label: "Gate",
    body: "No venue, broker, or crew lead is introduced before both of us sign.",
  },
  {
    label: "Follow-through",
    body: "A Memory Lane photobooth booking you make with someone I introduced, within 12 months, is still commissioned. Real estate development and event production I do on my own account are not.",
  },
  {
    label: "Pay",
    body: "Paid every month, within 15 days of the month's collection. While the rate is 15%, dollars over $4,000 of net are paid with the following month. Earlier months are not rewritten.",
  },
  {
    label: "Outside broker",
    body: "A room an outside broker opens splits 75% to the company, 17% to the venue, and 8% to that broker. The 8% comes off gross as the money is collected, so the company does not carry a commission balance for that broker. Direct rooms I open stay 80% company and 20% venue. The broker is not also paid from my commission. Nothing is paid for recruiting another broker, and there is no fee to take part.",
  },
  {
    label: "Management fee",
    body: "From month 6, I am paid $12,500 a month on top of commission. Once company cash, before the fee, has stayed above $200,000 for three months, the fee steps to $18,000 a month and stays there. It is paid to Dreamstate Ventures Inc. on the commission invoice. It does not come out of commission, and it does not buy more equity.",
  },
  {
    label: "Events",
    body: "An install that does not stay in the room, and that provides a Memory Lane photobooth, is priced per show. Profit splits 50% to me and 50% to the company. Profit is the surplus after labor, the truck, prints, and card fees. Guest payments still pay the venue 20%. A show with no surplus pays no event share, and the loss stays with the company. This is not the monthly 15/20/30, and it is not in the year-3 evaluation.",
  },
  {
    label: "Outside the booth",
    body: "Income in the same contract that is not providing the photobooth belongs to me alone. That includes event production and any other line on the contract. The company does not take a share of it. It is not revenue of Memory Lane, and it is not an asset in the sale.",
  },
  {
    label: "Independent work",
    body: "I reserve the right to do business on my own account, outside Memory Lane and not affiliated with it, with clients of the company and with clients introduced under this agreement. The reserved work is real estate development and event production. It is not a placement and it is not commissioned. Memory Lane does not share that income, and it is not part of the company being sold. Using the Memory Lane name on that work takes a separate written yes.",
  },
  {
    label: "First capital",
    body: `The Miami pilot is ${money(PILOT_CAPITAL)} for ${PILOT_BOOTHS} booths at ${money(PER_BOOTH_PLAN)} each, paid by Memory Lane's owners, not borrowed. The other ${NEW_BOOTHS - PILOT_BOOTHS} booths in months 3 through 6 are ${money(CAPITAL - PILOT_CAPITAL)} of machines, plus ${money(TRAVEL_ON_FIRST)} of travel stipend, ${money(WAVE_LOAN_PRINCIPAL)} on the notes. Memory Lane owns the machines. I am not paid out of the machine capital. The company pays the borrowed machines, the stipend, and the interest. Commission is not used.`,
  },
  {
    label: "Miami pilot",
    body: WAVE_ONE,
  },
  {
    label: "Travel stipend",
    body: TRAVEL_STIPEND,
  },
  {
    label: "The loan",
    body: `After the owner-funded pilot, the remaining new booths are financed with hard money. The planning rate is 14% a year, interest-only. ${LOAN_NOTE} ${LOAN_BILLING} 14% is not a quote. The lender does not take equity. The company pays the principal and the interest, including the travel stipend drawn from month 3. Commission is not used. The notes are retired before the sale.`,
  },
  {
    label: "Financing and the books",
    body: "Memory Lane follows my direction in securing reasonable financing, according to the rate of growth and the ability to scale. Memory Lane furnishes the current finances of the company, keeps accurate accounting, maintains the relationship with the manufacturer, keeps the software and the tracking, and carries out the software and backend requests required to create scalable systems. Those duties stay with Memory Lane. They do not move the notes onto commission, and they do not sell equity.",
  },
  {
    label: "Role",
    body: "I come in as Creative Strategist Officer (CSO). I will bring the booth count up to 200. I have the right to install 200 booths. The 4 booths already on the ground are not part of those 200. The company cannot reassign that right. Other partners may work placements of their own. Those are additional, and they do not replace the 200 I have the right to install.",
  },
  {
    label: "Booths already on the ground",
    body: EXISTING_BOOTH_RULE,
  },
  {
    label: "Equity",
    body: EQUITY_VESTING,
  },
  {
    label: "The sale",
    body: `End of year 3, at about ${EXIT_BOOTHS} booths, when the last equity tranche has vested. A sale or an early exit accelerates any unvested remainder in full. The year-3 figures are a planning model: an EBITDA factor on that year's run rate, then the loan payoff, then the fully vested ${percent(EQUITY_SHARE)}. They are not an appraisal. ${PRETAX_NOTE}`,
  },
  {
    label: "Outside this draft",
    body: "The crews on the booths already on the ground. Sites you decline. A retainer before month 6. A fee to join, or a payment for recruiting a broker. A fee when a placement brings in nothing. Commission after the sale, unless the agreement says it continues.",
  },
];
