"use client";

import { useState } from "react";
import { FleetLab } from "@/components/labs";
import { cities } from "@/lib/content";
import {
  BRAND,
  CAPITAL,
  COMPANY_SHARE,
  DECK_MODEL_MONTH,
  EQUITY_SHARE,
  EVAL_MONTH,
  EXIT_BOOTHS,
  EXISTING_BOOTHS,
  FLOOR_HIGH,
  FLOOR_LOW,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  HOLD_YEARS,
  INSTALL_PER_MACHINE,
  LOAN_RATE,
  NEW_BOOTHS,
  PARTNER,
  PER_BOOTH_PLAN,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_BUILD_MONTH,
  TRAVEL_SHORT_MONTH,
  OLD_FRIEND_MONTH,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  RATE_LINE_20,
  RATE_LINE_HIGH,
  RATE_LINE_LOW,
  RATE_LOW,
  RATE_YEAR_20,
  SARATOGA_DECK_MONTH,
  SARATOGA_MONTH,
  VENUE_SHARE,
  exitPath,
  hardMoneyInterest,
  money,
  percent,
} from "@/lib/deal";

const PACES = [
  ["Base", PACE_BASE],
  ["Mid", PACE_MID],
  ["High", PACE_HIGH],
] as const;

export function Raise() {
  const path = exitPath();

  return (
    <section id="raise">
      <div className="band">
        <div className="band-inner reveal">
          <p className="eyebrow light">
            <span>09</span>
            <span className="acc">The build</span>
          </p>
          <h2>Four booths is the proof. Two hundred is the company we sell.</h2>
          <p className="deck">
            {BRAND} has {EXISTING_BOOTHS} booths. The quiet ones do {money(FLOOR_LOW)} to{" "}
            {money(FLOOR_HIGH)} a month. The venue deck reports {money(SARATOGA_DECK_MONTH)} in
            the first month at Saratoga Race Course. A top month there was {money(SARATOGA_MONTH)}.
            The first {NEW_BOOTHS} booths are about {money(CAPITAL)} of machines the company owns,
            plus {money(TRAVEL_ON_FIRST)} of travel, {money(TRAVEL_SHORT_MONTH)} a month while they
            go in. The company pays the machines, the travel, and the interest. Commission is not
            used for the notes. The build
            draws add {money(TRAVEL_BUILD_MONTH)} a month of travel, {money(TRAVEL_ON_BUILD)} in
            all. The loan is hard money at{" "}
            {percent(LOAN_RATE)}, paid off in {HARD_MONEY_MONTHS_SHORT} to {HARD_MONEY_MONTHS_LONG}{" "}
            months, and it does not take equity. {PARTNER} is not paid that capital, and holds{" "}
            {percent(EQUITY_SHARE)}. {PARTNER} will bring the booth count up to {EXIT_BOOTHS}, and
            the company is sold at the end of year {HOLD_YEARS}. {PARTNER} has the right to install{" "}
            {EXIT_BOOTHS} booths. The {EXISTING_BOOTHS} already on the ground are not part of those{" "}
            {EXIT_BOOTHS}. The company cannot reassign that right. Other partners may add placements
            of their own. Those do not replace the {EXIT_BOOTHS} {PARTNER} has the right to install.
          </p>
          <div className="ask-grid">
            <p className="ask-stat">
              <span>First {NEW_BOOTHS} booths</span>
              <strong>{money(CAPITAL + TRAVEL_ON_FIRST)}</strong>
              <small>
                {money(CAPITAL)} of machines and {money(TRAVEL_ON_FIRST)} of travel
              </small>
            </p>
            <p className="ask-stat">
              <span>On the ground after it</span>
              <strong>{path.afterRaise}</strong>
              <small>
                {path.onGround} today, plus {NEW_BOOTHS}
              </small>
            </p>
            <p className="ask-stat">
              <span>Still to place</span>
              <strong>{path.remaining}</strong>
              <small>To reach {EXIT_BOOTHS}, then sell</small>
            </p>
          </div>
          <div className="facts">
            <p className="fact">
              <span>Floor you already see</span>
              <strong>
                {money(FLOOR_LOW)}–{money(FLOOR_HIGH)}
              </strong>
              <small>per booth, per month</small>
            </p>
            <p className="fact">
              <span>Deck model</span>
              <strong>{money(DECK_MODEL_MONTH)}</strong>
              <small>100 sessions, Thursday–Sunday, $10</small>
            </p>
            <p className="fact">
              <span>Saratoga</span>
              <strong>{money(SARATOGA_DECK_MONTH)} / {money(SARATOGA_MONTH)}</strong>
              <small>First month in the deck, then a top month</small>
            </p>
          </div>
        </div>
      </div>
      <div className="chapter">
        <div className="chapter-inner">
          <h3>The first {NEW_BOOTHS}, against the floor you have.</h3>
          <p className="deck">
            Slide the count or the month. Capital follows the {money(PER_BOOTH_PLAN)} planning
            allowance, so {NEW_BOOTHS} booths reads {money(CAPITAL)}. That allowance covers the
            machine, delivery, and the first install. It is not a vendor quote. The plan also
            counts the crew and the truck on the day, about {money(INSTALL_PER_MACHINE)} a machine,
            and does not take that out of this allowance.
          </p>
          <FleetLab />
          <h3 className="subhead">If one pace applied to all {EXIT_BOOTHS}.</h3>
          <p className="deck">
            These rows multiply one month by {EXIT_BOOTHS}. Base is {money(PACE_BASE)}, mid is{" "}
            {money(PACE_MID)}, high is {money(PACE_HIGH)}. The booths on the ground today do{" "}
            {money(FLOOR_LOW)} to {money(FLOOR_HIGH)}. The company evaluation in the year-3
            section uses an average of {money(EVAL_MONTH)} a month per booth.
          </p>
          <div className="ledger-wrap">
            <table className="ledger">
              <caption className="sr-only">
                Illustrative gross if every booth ran the same monthly pace
              </caption>
              <thead>
                <tr>
                  <th>Pace</th>
                  <th>One booth / month</th>
                  <th>{EXIT_BOOTHS} booths / month</th>
                  <th>{EXIT_BOOTHS} booths / year</th>
                </tr>
              </thead>
              <tbody>
                {PACES.map(([label, monthly]) => (
                  <tr key={label} className={label === "Base" ? "hi" : undefined}>
                    <td>{label}</td>
                    <td>{money(monthly)}</td>
                    <td>{money(monthly * EXIT_BOOTHS)}</td>
                    <td>{money(monthly * EXIT_BOOTHS * 12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <article className="card spaced">
            <p className="kicker">After this check</p>
            <h3>
              {path.remaining} booths still sit between {path.afterRaise} and the sale.
            </h3>
            <p>
              At the same {money(PER_BOOTH_PLAN)} planning allowance, those {path.remaining} are
              about {money(path.capitalAfterRaise)}. From the {path.onGround} booths today to{" "}
              {EXIT_BOOTHS} is about {money(path.capitalToExit)} of new machines. The company pays
              those notes too. No equity is sold to fund them.
            </p>
          </article>
          <article className="card spaced">
            <p className="kicker">Do not multiply the ceiling</p>
            <h3>
              Saratoga is one booth. {money(SARATOGA_DECK_MONTH)} in the deck,{" "}
              {money(SARATOGA_MONTH)} in a top month.
            </h3>
            <p>
              Neither figure is a run-rate for {EXIT_BOOTHS} booths. Old Friend in New York, cited
              in the venue deck, is a comparable at about {money(OLD_FRIEND_MONTH)} a month. That is their booth,
              not a {BRAND} result.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Cities() {
  const [name, setName] = useState(cities[0].name);
  const city = cities.find((item) => item.name === name) ?? cities[0];

  return (
    <section className="chapter" id="cities">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>11</span>
          <span className="acc">The cities</span>
        </p>
        <h2>Eleven cities. A team in each.</h2>
        <p className="deck">
          The first wave is a few {BRAND} booths in a city, in rooms with the foot traffic the
          booth was built for. Each city gets management for the booths that stay. A room an
          outside broker opens pays that broker 8% of gross. A temporary photobooth install splits
          its profit 50/50. Real estate development and event production outside the booth are
          Dreamstate&apos;s own work. Rooms and people stay in the book until we sign.
        </p>
        <div className="city-layout">
          <div className="city-list" role="group" aria-label="Cities">
            {cities.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={item.name === city.name}
                onClick={() => setName(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <article className="city-panel" aria-live="polite">
            <p className="kicker">On the map</p>
            <h3>{city.name}</h3>
            <p>{city.note}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Close() {
  const firstPrincipal = CAPITAL + TRAVEL_ON_FIRST;
  const firstInterest = hardMoneyInterest(firstPrincipal, LOAN_RATE, HARD_MONEY_MONTHS_LONG);
  const asks = [
    [
      "Confirm the split and the equity",
      `Locations pay the venue ${percent(VENUE_SHARE)}. Commission is monthly, on each machine's net: the company's ${percent(COMPANY_SHARE)} minus that machine's maintenance. Gross under ${money(RATE_LINE_20)} is ${percent(RATE_LOW)} on up to ${money(RATE_LINE_LOW)} of that net. From ${money(RATE_LINE_20)} until ${money(RATE_LINE_HIGH)} the month is 20% on the whole net. At ${money(RATE_LINE_HIGH)} or more it is 30%. Once the year's gross reaches ${money(RATE_YEAR_20)}, later months hold 20%. Dreamstate holds ${percent(EQUITY_SHARE)} of the company. Memory Lane holders hold ${percent(1 - EQUITY_SHARE)}. The company pays the notes. The sale is at the end of year ${HOLD_YEARS}.`,
    ],
    [
      "Sign the agreement",
      `Phil Tchahey, for ${BRAND}, and ${PARTNER}. No venue, broker, or crew lead before that signature.`,
    ],
    [
      "Fund the thirty booths",
      `${money(CAPITAL)} of machines for ${NEW_BOOTHS} booths the company owns, about ${money(PER_BOOTH_PLAN)} each, plus ${money(TRAVEL_ON_FIRST)} of travel at ${money(TRAVEL_SHORT_MONTH)} a month. The company pays that ${money(firstPrincipal)} and ${money(firstInterest)} of 9-month interest. Commission is not used. The build adds ${money(TRAVEL_ON_BUILD)} more travel, ${money(TRAVEL_BUILD_MONTH)} a month, on the same notes. Hard money at ${percent(LOAN_RATE)}, paid off in ${HARD_MONEY_MONTHS_SHORT} to ${HARD_MONEY_MONTHS_LONG} months. It does not take equity.`,
    ],
    [
      "Bring the booth count up to 200",
      `${PARTNER} will bring the booth count up to ${EXIT_BOOTHS}. ${PARTNER} has the right to install ${EXIT_BOOTHS} booths. The ${EXISTING_BOOTHS} already on the ground are not part of those ${EXIT_BOOTHS}. The company cannot reassign that right. Other partners may work placements of their own. Those do not replace the ${EXIT_BOOTHS} ${PARTNER} has the right to install, and they are not in this budget. The sale is at the end of year ${HOLD_YEARS}. Monthly gross sets the commission rate. A room an outside broker opens pays that broker 8% of gross, the venue 17%, and the company 75%. Direct rooms stay 80/20. A temporary photobooth install splits its profit 50/50. Income in that contract that is not the booth, and independent real estate development or event production for these clients, stays with Dreamstate.`,
    ],
    [
      "Follow Dreamstate's direction",
      "Memory Lane follows Dreamstate's direction in securing reasonable financing, according to the rate of growth and the ability to scale. Memory Lane furnishes the current finances, keeps accurate accounting, maintains the manufacturer, and keeps the software, the tracking, and the backend requests that make the systems scale. Those duties stay with Memory Lane. They do not move the notes onto commission, and they do not sell equity.",
    ],
  ];

  return (
    <section className="close" id="next">
      <div className="close-inner">
        <p className="eyebrow light">
          <span>12</span>
          <span className="acc">Next</span>
        </p>
        <h2>Sign. Then we build the network.</h2>
        <ol className="asks">
          {asks.map(([title, body], index) => (
            <li key={title}>
              <span className="ask-n">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <footer className="colophon">
          <p>
            {PARTNER} · Prepared for Phil Tchahey, {BRAND} · December 2026
          </p>
          <p>A proposal, not legal advice. The signed agreement is what binds us.</p>
        </footer>
      </div>
    </section>
  );
}
