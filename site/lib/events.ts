import {
  CARD_FEE,
  COMPANY_SHARE,
  EVENT_PROFIT_SHARE,
  PER_BOOTH_PLAN,
  PHOTOS_PER_SESSION,
  PRINT_COST,
  SESSION_PRICE,
  VENUE_SHARE,
} from "@/lib/deal";

export type ShowInput = {
  booths: number;
  days: number;
  loadInHours: number;
  loadOutHours: number;
  laborRate: number;
  truckDays: number;
  truckDayRate: number;
  rentalFee: number;
  grant: number;
  sessionsPerBoothPerDay: number;
  /** Contract income that is not the photobooth. Dreamstate keeps all of it. */
  outsideIncome: number;
};

/** The sample show on the events sheet. The calculator opens on these figures. */
export const SAMPLE_SHOW: ShowInput = {
  booths: 2,
  days: 3,
  loadInHours: 8,
  loadOutHours: 4,
  laborRate: 50,
  truckDays: 2,
  truckDayRate: 200,
  rentalFee: 8_000,
  grant: 2_000,
  sessionsPerBoothPerDay: 40,
  outsideIncome: 15_000,
};

export type ShowResult = {
  booths: number;
  days: number;
  labor: number;
  truck: number;
  sessionGross: number;
  venueOnSessions: number;
  companyOnSessions: number;
  prints: number;
  cards: number;
  revenue: number;
  cost: number;
  surplus: number;
  /** Half the profit. Zero when the show has no surplus. */
  dreamstateProfit: number;
  /** The company's half of the profit, or the whole loss when the show does not cover its costs. */
  companyProfit: number;
  /** Paid to Dreamstate alone. Not show revenue, and not part of the surplus. */
  outsideIncome: number;
  boothValue: number;
  /** Company profit on this show divided by the planning value of the booths on site. */
  returnOnBooth: number;
};

function amount(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

/** One festival, popup, or private event. Not part of the monthly rate or the year-3 evaluation. */
export function showEconomics(input: ShowInput): ShowResult {
  const booths = Math.round(amount(input.booths));
  const days = amount(input.days);
  const labor = (amount(input.loadInHours) + amount(input.loadOutHours)) * amount(input.laborRate);
  const truck = amount(input.truckDays) * amount(input.truckDayRate);
  const sessions = booths * days * amount(input.sessionsPerBoothPerDay);
  const sessionGross = sessions * SESSION_PRICE;
  const venueOnSessions = sessionGross * VENUE_SHARE;
  const companyOnSessions = sessionGross * COMPANY_SHARE;
  const prints = sessions * PHOTOS_PER_SESSION * PRINT_COST;
  const cards = sessionGross * CARD_FEE;
  const rentalFee = amount(input.rentalFee);
  const grant = amount(input.grant);
  const revenue = rentalFee + grant + companyOnSessions;
  const cost = labor + truck + prints + cards;
  const surplus = revenue - cost;
  const dreamstateProfit = surplus > 0 ? surplus * EVENT_PROFIT_SHARE : 0;
  const companyProfit = surplus - dreamstateProfit;
  const outsideIncome = amount(input.outsideIncome);
  const boothValue = booths * PER_BOOTH_PLAN;
  return {
    booths,
    days,
    labor,
    truck,
    sessionGross,
    venueOnSessions,
    companyOnSessions,
    prints,
    cards,
    revenue,
    cost,
    surplus,
    dreamstateProfit,
    companyProfit,
    outsideIncome,
    boothValue,
    returnOnBooth: boothValue > 0 ? companyProfit / boothValue : 0,
  };
}
