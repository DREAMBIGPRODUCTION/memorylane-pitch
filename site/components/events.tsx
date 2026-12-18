"use client";

import { useState, type ChangeEvent } from "react";
import { showEconomics, type ShowInput } from "@/lib/events";
import {
  BRAND,
  COMPANY_SHARE,
  EVENT_PROFIT_SHARE,
  PARTNER,
  PER_BOOTH_PLAN,
  SESSION_PRICE,
  VENUE_SHARE,
  money,
  percent,
} from "@/lib/deal";

const OPEN: ShowInput = {
  booths: 1,
  days: 3,
  loadInHours: 0,
  loadOutHours: 0,
  laborRate: 0,
  truckDays: 2,
  truckDayRate: 0,
  rentalFee: 0,
  grant: 0,
  sessionsPerBoothPerDay: 0,
  outsideIncome: 0,
};

function readAmount(value: string, fallback: number): number {
  const next = Number(value);
  return Number.isFinite(next) ? Math.max(0, next) : fallback;
}

export function EventsPage() {
  const [show, setShow] = useState<ShowInput>(OPEN);
  const result = showEconomics(show);

  const set = (key: keyof ShowInput) => (event: ChangeEvent<HTMLInputElement>) => {
    setShow((current) => ({ ...current, [key]: readAmount(event.target.value, current[key]) }));
  };

  return (
    <div className="shell events-shell">
      <header className="nav">
        <a className="skip" href="#events">
          Skip to the show
        </a>
        <a className="nav-brand" href="/">
          <span className="sq" aria-hidden="true" />
          Dreamstate
        </a>
        <a href="/sheets">Sheets</a>
        <p className="nav-foot">Events · Confidential · Dec 2026</p>
        <a className="text-link" href="/">
          Back to the proposal
        </a>
      </header>
      <main>
        <section className="chapter" id="events">
          <div className="chapter-inner reveal">
            <p className="eyebrow">
              <span>Events</span>
              <span className="acc">Priced per show</span>
            </p>
            <h2>Festivals, popups, and events.</h2>
            <p className="deck">
              A booth that stays in a room is the monthly rate and the year-3 evaluation. A
              festival, a popup, or a private event is not. Profit on a temporary photobooth
              install splits {percent(EVENT_PROFIT_SHARE)} to {PARTNER} and{" "}
              {percent(1 - EVENT_PROFIT_SHARE)} to the company, after the show costs.
            </p>
            <p className="deck">
              {PARTNER} has the production background: technical production for events and
              festivals, and events produced in Miami. No festival, client, or room is named here.
              Names stay off the page until the agreement is signed.
            </p>

            <div className="split">
              <article className="card">
                <p className="kicker">The show</p>
                <h3>What gets a price</h3>
                <p>Festivals. Popups. Private events. Any install that does not stay in the room.</p>
                <p>
                  Each one is a load-in, a run, and a load-out. The profit splits in half. It is
                  not the monthly commission.
                </p>
              </article>
              <article className="card">
                <p className="kicker">Outside the evaluation</p>
                <h3>Not in the $5,000 average</h3>
                <p>
                  Session revenue on a show is still the {BRAND} booth at {money(SESSION_PRICE)} a
                  session. The company keeps {percent(COMPANY_SHARE)} of what guests pay. The room
                  keeps {percent(VENUE_SHARE)}.
                </p>
                <p>
                  The rental fee and a festival grant are show revenue. After the costs, the
                  surplus splits in half. Income on the contract that is not the booth stays with{" "}
                  {PARTNER}. None of this is added into the year-3 EBITDA.
                </p>
              </article>
            </div>

            <h3 className="subhead">Price this show</h3>
            <p className="deck">
              Labor, the truck, the rental fee, and the grant start at zero. Nothing below is a
              quote. Truck days start at two: one day out, one day back. The booth&apos;s planning
              value is {money(PER_BOOTH_PLAN)}.
            </p>
            <div className="assume">
              <div className="assume-grid">
                <label>
                  Booths on the show
                  <input type="number" min={0} step={1} value={show.booths} onChange={set("booths")} />
                </label>
                <label>
                  Days on site
                  <input type="number" min={0} step={1} value={show.days} onChange={set("days")} />
                </label>
                <label>
                  Load-in hours
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={show.loadInHours}
                    onChange={set("loadInHours")}
                  />
                </label>
                <label>
                  Load-out hours
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={show.loadOutHours}
                    onChange={set("loadOutHours")}
                  />
                </label>
                <label>
                  Crew rate, per hour
                  <input
                    type="number"
                    min={0}
                    step={5}
                    value={show.laborRate}
                    onChange={set("laborRate")}
                  />
                </label>
                <label>
                  Truck days, out and back
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={show.truckDays}
                    onChange={set("truckDays")}
                  />
                </label>
                <label>
                  Truck, per day
                  <input
                    type="number"
                    min={0}
                    step={25}
                    value={show.truckDayRate}
                    onChange={set("truckDayRate")}
                  />
                </label>
                <label>
                  Booth rental fee
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={show.rentalFee}
                    onChange={set("rentalFee")}
                  />
                </label>
                <label>
                  Festival grant
                  <input type="number" min={0} step={100} value={show.grant} onChange={set("grant")} />
                </label>
                <label>
                  Paid sessions, per booth per day
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={show.sessionsPerBoothPerDay}
                    onChange={set("sessionsPerBoothPerDay")}
                  />
                </label>
                <label>
                  Contract income outside the booth
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={show.outsideIncome}
                    onChange={set("outsideIncome")}
                  />
                </label>
              </div>
            </div>

            <div className="lab-top">
              <div>
                <p className="readout-label">Company return on the booth, this show</p>
                <p className="readout-keep">{percent(result.returnOnBooth)}</p>
              </div>
              <div className="readout-grid">
                <p>
                  <span className="readout-label">{PARTNER} half of the profit</span>
                  <strong>{money(result.dreamstateProfit)}</strong>
                </p>
                <p>
                  <span className="readout-label">Booth value on site</span>
                  <strong>{money(result.boothValue)}</strong>
                </p>
              </div>
            </div>

            <h3 className="subhead">From the fee to the return</h3>
            <dl className="bridge">
              <div>
                <dt>Booth rental fee</dt>
                <dd>{money(show.rentalFee)}</dd>
              </div>
              <div>
                <dt>Festival grant</dt>
                <dd>{money(show.grant)}</dd>
              </div>
              <div>
                <dt>Guests pay, {money(SESSION_PRICE)} a session</dt>
                <dd>{money(result.sessionGross)}</dd>
              </div>
              <div>
                <dt>Room keeps {percent(VENUE_SHARE)} of guest payments</dt>
                <dd>{money(result.venueOnSessions)}</dd>
              </div>
              <div>
                <dt>Company keeps {percent(COMPANY_SHARE)} of guest payments</dt>
                <dd>{money(result.companyOnSessions)}</dd>
              </div>
              <div>
                <dt>Company in, rental plus grant plus its share of sessions</dt>
                <dd>{money(result.revenue)}</dd>
              </div>
              <div>
                <dt>Load-in and load-out labor</dt>
                <dd>{money(result.labor)}</dd>
              </div>
              <div>
                <dt>Truck, out and back</dt>
                <dd>{money(result.truck)}</dd>
              </div>
              <div>
                <dt>Prints and card fees on guest payments</dt>
                <dd>{money(result.prints + result.cards)}</dd>
              </div>
              <div className="is-result">
                <dt>Surplus after the show costs</dt>
                <dd>{money(result.surplus)}</dd>
              </div>
              <div>
                <dt>
                  {PARTNER} {percent(EVENT_PROFIT_SHARE)} of the profit
                </dt>
                <dd>{money(result.dreamstateProfit)}</dd>
              </div>
              <div className="is-result">
                <dt>Company {percent(1 - EVENT_PROFIT_SHARE)} of the profit</dt>
                <dd>{money(result.companyProfit)}</dd>
              </div>
              <div>
                <dt>Contract income outside the booth, kept by {PARTNER}</dt>
                <dd>{money(result.outsideIncome)}</dd>
              </div>
              <div className="is-result">
                <dt>Company return on the booths on site</dt>
                <dd>{percent(result.returnOnBooth)}</dd>
              </div>
            </dl>
            <p className="fine">
              Profit is the surplus after labor, the truck, prints, and card fees.{" "}
              {percent(EVENT_PROFIT_SHARE)} of a surplus is {PARTNER}&apos;s.{" "}
              {percent(1 - EVENT_PROFIT_SHARE)} stays with the company. A show with no surplus pays
              no event share, and the loss stays with the company. Return on the booth is the
              company&apos;s half, divided by {money(PER_BOOTH_PLAN)} times the booths on site. It
              is one show, not a year, and not the company valuation. Income on the contract that
              is not the photobooth is {PARTNER}&apos;s alone. {PARTNER} also reserves the right to
              take real estate development and event production for these clients on its own
              account, outside {BRAND}. A grant is money a festival or a sponsor pays to have the
              booth there. It is potential until that show is signed.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
