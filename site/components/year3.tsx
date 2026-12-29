"use client";

import { useState } from "react";
import { LOAN_BILLING, LOAN_NOTE, PRETAX_NOTE } from "@/lib/content";
import {
  CITY_COUNT,
  CITY_OVERHEAD,
  COMPANY_SHARE,
  DEPRECIATION_YEARS,
  EQUITY_SHARE,
  EVAL_MONTH,
  EXIT_BOOTHS,
  EXISTING_BOOTHS,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  HOLD_MONTHS,
  HOLD_YEARS,
  LOAN_RATE,
  MANAGEMENT_FEE,
  MANAGEMENT_FEE_STEP,
  MULTIPLE_BASE,
  MULTIPLE_HIGH,
  MULTIPLE_LOW,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  SERVICE_RESERVE,
  TRAVEL_RESERVE,
  VENUE_SHARE,
  maintenanceMonth,
  money,
  percent,
  yearThree,
} from "@/lib/deal";

const PACES = [
  { label: "Average", value: EVAL_MONTH },
  { label: "Base", value: PACE_BASE },
  { label: "Mid", value: PACE_MID },
  { label: "High", value: PACE_HIGH },
] as const;

const MULTIPLES = [MULTIPLE_LOW, MULTIPLE_BASE, MULTIPLE_HIGH] as const;

function readNumber(value: string, fallback: number): number {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

export function YearThreeSection() {
  const [monthly, setMonthly] = useState(EVAL_MONTH);
  const [multiple, setMultiple] = useState<number>(MULTIPLE_BASE);
  const [service, setService] = useState(SERVICE_RESERVE);
  const [cityOverhead, setCityOverhead] = useState(CITY_OVERHEAD);
  const [loanPercent, setLoanPercent] = useState(Math.round(LOAN_RATE * 100));

  const input = {
    monthlyGrossEach: monthly,
    serviceReserve: service,
    cityOverhead,
    annualRate: loanPercent / 100,
  };
  const view = yearThree({ ...input, multiple });
  const cases = MULTIPLES.map((factor) => yearThree({ ...input, multiple: factor }));
  const paces = PACES.map((pace) => ({
    label: pace.label,
    model: yearThree({ ...input, monthlyGrossEach: pace.value, multiple }),
  }));
  const maint = maintenanceMonth(monthly, service);
  const defaults =
    service === SERVICE_RESERVE &&
    cityOverhead === CITY_OVERHEAD &&
    loanPercent === Math.round(LOAN_RATE * 100);

  return (
    <section className="chapter" id="year3">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>10</span>
          <span className="acc">Year 3</span>
        </p>
        <h2>What the company is worth at the sale.</h2>
        <p className="deck">
          Two different 80/20 splits. At a location, the company keeps {percent(COMPANY_SHARE)}{" "}
          and the venue keeps {percent(VENUE_SHARE)}. At the company, the{" "}
          {percent(EQUITY_SHARE)} vests in milestones and is fully vested at {EXIT_BOOTHS} booths.
          Memory Lane holders keep the rest.
          Commission is paid monthly on each placed machine&apos;s net. It runs during the hold,
          and this model ends it at the sale. The {EXISTING_BOOTHS} booths already on the ground
          stay in the company totals. I did not place them, so the commission on them stays with
          you. My {percent(EQUITY_SHARE)} covers the whole company, including those{" "}
          {EXISTING_BOOTHS}. They stay open to relocation if they are underperforming or resources
          are constrained and a better plan is ready, subject to the cancellation terms of their
          venue contracts. Commission on the machines I place is my revenue during the hold. The
          equity below is the sale, and it is separate. The month-by-month
          projection
          of the commission is on the <a className="text-link" href="/plan#commission">plan</a>.
        </p>
        <p className="deck">
          The company evaluation uses an average of {money(EVAL_MONTH)} a month per booth. Base
          is {money(PACE_BASE)}, mid is {money(PACE_MID)}, and high is {money(PACE_HIGH)}. The
          case opens on the average and a {MULTIPLE_BASE}× EBITDA factor. This is a planning
          model, not an appraisal and not an offer.
        </p>

        <div className="year3">
          <div className="lab-top">
            <div>
              <p className="readout-label">Fully vested {percent(EQUITY_SHARE)} at the sale</p>
              <p className="readout-keep">{money(view.dreamstate)}</p>
            </div>
            <div className="readout-grid">
              <p>
                <span className="readout-label">Enterprise value</span>
                <strong>{money(view.enterpriseValue)}</strong>
              </p>
              <p>
                <span className="readout-label">Equity after the loan</span>
                <strong>{money(view.equityValue)}</strong>
              </p>
            </div>
          </div>

          <label className="field" htmlFor="year3-monthly">
            <span className="field-label">
              <span>Gross per booth, per month</span>
              <span>{money(monthly)}</span>
            </span>
            <input
              id="year3-monthly"
              type="range"
              min={PACE_BASE}
              max={PACE_HIGH}
              step={100}
              value={monthly}
              onChange={(event) => setMonthly(readNumber(event.target.value, monthly))}
            />
          </label>
          <div className="presets" role="group" aria-label="Monthly gross per booth">
            {PACES.map((pace) => (
              <button
                key={pace.label}
                type="button"
                className="preset"
                aria-pressed={monthly === pace.value}
                onClick={() => setMonthly(pace.value)}
              >
                {pace.label} {money(pace.value)}
              </button>
            ))}
          </div>
          <div className="presets" role="group" aria-label="EBITDA factor">
            {MULTIPLES.map((factor) => (
              <button
                key={factor}
                type="button"
                className="preset"
                aria-pressed={multiple === factor}
                onClick={() => setMultiple(factor)}
              >
                {factor}× EBITDA
              </button>
            ))}
          </div>

          <h3 className="subhead">From gross to equity</h3>
          <dl className="bridge">
            <div>
              <dt>
                Location gross, {view.booths} booths, one year
              </dt>
              <dd>{money(view.annualGross)}</dd>
            </div>
            <div>
              <dt>Venue keeps {percent(VENUE_SHARE)}</dt>
              <dd>{money(view.venue)}</dd>
            </div>
            <div>
              <dt>Company keeps {percent(COMPANY_SHARE)}</dt>
              <dd>{money(view.company)}</dd>
            </div>
            <div>
              <dt>Maintenance</dt>
              <dd>{money(view.maintenance)}</dd>
            </div>
            <div>
              <dt>Machine net for the year, the monthly bases added up</dt>
              <dd>{money(view.pool)}</dd>
            </div>
            <div>
              <dt>
                Commission. Monthly gross sets the rate, paid on the year&apos;s net. This pace
                holds {percent(view.commissionRate)}
              </dt>
              <dd>{money(view.commission)}</dd>
            </div>
            <div>
              <dt>Management fee, on top of commission</dt>
              <dd>{money(view.managementFee)}</dd>
            </div>
            <div>
              <dt>
                City allowance, {CITY_COUNT} cities
              </dt>
              <dd>{money(view.overhead)}</dd>
            </div>
            <div className="is-result">
              <dt>EBITDA</dt>
              <dd>{money(view.ebitda)}</dd>
            </div>
            <div>
              <dt>Enterprise value at {view.multiple}×</dt>
              <dd>{money(view.enterpriseValue)}</dd>
            </div>
            <div>
              <dt>Hard-money balance at the sale</dt>
              <dd>{money(view.loanPayoff)}</dd>
            </div>
            <div className="is-result">
              <dt>Equity value</dt>
              <dd>{money(view.equityValue)}</dd>
            </div>
            <div className="is-result">
              <dt>Fully vested {percent(EQUITY_SHARE)}</dt>
              <dd>{money(view.dreamstate)}</dd>
            </div>
            <div>
              <dt>Memory Lane holders {percent(1 - EQUITY_SHARE)}</dt>
              <dd>{money(view.memoryLane)}</dd>
            </div>
          </dl>

          <h3 className="subhead">The average, then the other paces, at {multiple}×</h3>
          <p className="deck">
            The company evaluation is the {money(EVAL_MONTH)} average. Base, mid, and high are
            the other monthly gross figures.
          </p>
          <div className="ledger-wrap" tabIndex={0}>
            <table className="ledger wide">
              <caption className="sr-only">
                Exit-year value at the selected EBITDA factor for four monthly paces
              </caption>
              <thead>
                <tr>
                  <th scope="col">Pace</th>
                  <th scope="col">Gross</th>
                  <th scope="col">EBITDA</th>
                  <th scope="col">Enterprise value</th>
                  <th scope="col">Equity</th>
                  <th scope="col">Fully vested {percent(EQUITY_SHARE)}</th>
                </tr>
              </thead>
              <tbody>
                {paces.map((pace) => (
                  <tr
                    key={pace.label}
                    className={pace.model.monthlyGrossEach === monthly ? "hi" : undefined}
                  >
                    <td>{pace.label}</td>
                    <td>{money(pace.model.annualGross)}</td>
                    <td>{money(pace.model.ebitda)}</td>
                    <td>{money(pace.model.enterpriseValue)}</td>
                    <td>{money(pace.model.equityValue)}</td>
                    <td>{money(pace.model.dreamstate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="subhead">The same EBITDA at 3×, 4×, and 5×</h3>
          <div className="ledger-wrap" tabIndex={0}>
            <table className="ledger wide">
              <caption className="sr-only">
                Enterprise value and equity at three EBITDA factors
              </caption>
              <thead>
                <tr>
                  <th scope="col">Factor</th>
                  <th scope="col">Enterprise value</th>
                  <th scope="col">Equity after the loan</th>
                  <th scope="col">Fully vested {percent(EQUITY_SHARE)}</th>
                  <th scope="col">Memory Lane {percent(1 - EQUITY_SHARE)}</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((row) => (
                  <tr key={row.multiple} className={row.multiple === multiple ? "hi" : undefined}>
                    <td>{row.multiple}×</td>
                    <td>{money(row.enterpriseValue)}</td>
                    <td>{money(row.equityValue)}</td>
                    <td>{money(row.dreamstate)}</td>
                    <td>{money(row.memoryLane)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="split">
            <article className="card">
              <p className="kicker">Maintenance, one booth, one month</p>
              <h3>{money(maint.total)} at this pace.</h3>
              <dl className="bridge">
                <div>
                  <dt>Prints, four photos at twenty cents</dt>
                  <dd>{money(maint.prints)}</dd>
                </div>
                <div>
                  <dt>Card fees, 3%</dt>
                  <dd>{money(maint.cards)}</dd>
                </div>
                <div>
                  <dt>Service reserve</dt>
                  <dd>{money(maint.service)}</dd>
                </div>
                <div className="is-result">
                  <dt>All {view.booths} booths, one year</dt>
                  <dd>{money(view.maintenance)}</dd>
                </div>
              </dl>
              <p>
                Dye-sub prints often land between ten and twenty-five cents. Twenty cents, a 3%
                card fee, and {money(maint.service)} a month for parts, a visit, and power are
                the planning build. Prints and cards scale with sessions. The service reserve does
                not. This is not an invoice.
              </p>
            </article>
            <article className="card">
              <p className="kicker">Paying off the machines</p>
              <h3>{money(view.loanPayoff)} left at the sale.</h3>
              <dl className="bridge">
                <div>
                  <dt>
                    Principal, {Math.max(0, view.booths - EXISTING_BOOTHS - PILOT_BOOTHS)} booths on
                    the notes plus {money(TRAVEL_RESERVE)} of travel. The {PILOT_BOOTHS}-booth pilot
                    is not in this.
                  </dt>
                  <dd>{money(view.loanPrincipal)}</dd>
                </div>
                <div>
                  <dt>Taken from commission</dt>
                  <dd>{money(view.dreamstateOnLoan)}</dd>
                </div>
                <div>
                  <dt>Company pays the principal</dt>
                  <dd>{money(view.companyOnLoan)}</dd>
                </div>
                <div>
                  <dt>Interest-only, per month, at {loanPercent}%</dt>
                  <dd>{money(view.loanPayment)}</dd>
                </div>
                <div>
                  <dt>Interest over {HARD_MONEY_MONTHS_SHORT} months, paid by the company</dt>
                  <dd>{money(view.interestShort)}</dd>
                </div>
                <div>
                  <dt>Interest over {HARD_MONEY_MONTHS_LONG} months, paid by the company</dt>
                  <dd>{money(view.interestPaid)}</dd>
                </div>
                <div>
                  <dt>Principal due at payoff</dt>
                  <dd>{money(view.balloonPayoff)}</dd>
                </div>
                <div className="is-result">
                  <dt>Balance at the sale, month {HOLD_MONTHS}</dt>
                  <dd>{money(view.loanPayoff)}</dd>
                </div>
              </dl>
              <p>
                No loan balance was provided. Hardware is {money(PER_BOOTH_PLAN)} a booth.{" "}
                {LOAN_NOTE} The {EXISTING_BOOTHS} booths already on the ground are treated as owned.
                The company pays the borrowed booths, the {money(TRAVEL_RESERVE)} travel reserve, and
                the interest. None of that comes out of commission. The note is hard money at{" "}
                {loanPercent}% a year, interest-only. {LOAN_BILLING} {loanPercent}% is a current
                hard-money planning rate, not a quote. The year being valued already has the booths
                in place for the full year, so a note of that length is retired before the sale.
                Interest is cash during the hold. It is not taken out of EBITDA. The monthly figure
                is rounded. The {HARD_MONEY_MONTHS_SHORT}-month and {HARD_MONEY_MONTHS_LONG}-month
                totals are the exact interest. The loan does not take equity. Paying the notes does
                not vest a tranche and does not unwind one that has vested. {PRETAX_NOTE}
              </p>
            </article>
          </div>

          <article className="card spaced">
            <p className="kicker">The booths as assets</p>
            <h3>
              {money(view.replacementCost)} to replace. About {money(view.bookValue)} on the books.
            </h3>
            <p>
              Replacement cost is {view.booths} booths at {money(PER_BOOTH_PLAN)}. Book value
              assumes the fleet is built evenly over {HOLD_YEARS} years and depreciated
              straight-line over {DEPRECIATION_YEARS} years, so the average booth is a year and a
              half old and about 70% of cost remains.
            </p>
            <p>
              That asset figure is not added to the enterprise value. The multiple is on earnings.
              The machines are the floor if the earnings are not there.
            </p>
          </article>

          <details className="assume">
            <summary>Change the service reserve, the city allowance, or the hard-money rate</summary>
            <div className="assume-grid">
              <label>
                Service reserve, per booth per month
                <input
                  type="number"
                  min={0}
                  max={500}
                  step={5}
                  value={service}
                  onChange={(event) =>
                    setService(Math.min(500, Math.max(0, readNumber(event.target.value, service))))
                  }
                />
              </label>
              <label>
                City allowance, per city per month
                <input
                  type="number"
                  min={0}
                  max={20_000}
                  step={100}
                  value={cityOverhead}
                  onChange={(event) =>
                    setCityOverhead(
                      Math.min(20_000, Math.max(0, readNumber(event.target.value, cityOverhead))),
                    )
                  }
                />
              </label>
              <label>
                Hard-money rate, percent a year
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.5}
                  value={loanPercent}
                  onChange={(event) =>
                    setLoanPercent(
                      Math.min(20, Math.max(0, readNumber(event.target.value, loanPercent))),
                    )
                  }
                />
              </label>
            </div>
            <p className="fine">
              {defaults
                ? `Published case: ${money(SERVICE_RESERVE)} service, ${money(CITY_OVERHEAD)} a city, ${Math.round(LOAN_RATE * 100)}% hard money, paid off in ${HARD_MONEY_MONTHS_SHORT} to ${HARD_MONEY_MONTHS_LONG} months.`
                : "These inputs have moved off the published case. The write-up uses the published figures."}
            </p>
          </details>

          <p className="fine">
            The year being valued assumes all {EXIT_BOOTHS} booths are in place for the full
            year. A trailing twelve months would be lower if the last booths arrive during year{" "}
            {HOLD_YEARS}. Commission is paid each month on that machine&apos;s net. The city allowance
            is {money(cityOverhead)} a city a month across {CITY_COUNT} cities,{" "}
            {money(view.overhead)} a year. The management fee is {money(view.managementFee)} in
            this year, {money(MANAGEMENT_FEE_STEP)} a month when the run rate clears the trigger,
            and {money(MANAGEMENT_FEE)} a month when it does not. Both come off EBITDA. Neither is
            taken out of machine net before commission. The city allowance is standing management
            for booths that stay. An outside broker&apos;s 8% and event labor sit outside it.
          </p>
          <p className="fine">
            Owner-operated photo booth businesses and vending routes are often discussed around
            two to three times seller&apos;s discretionary earnings. A staffed network of this
            size is shown here on EBITDA, at {MULTIPLE_LOW}×, {MULTIPLE_BASE}×, and{" "}
            {MULTIPLE_HIGH}×, so the factor is visible. {MULTIPLE_BASE}× is the headline. It is a
            planning band.
          </p>
          <p className="fine">
            During the three years, commission reduces what the company retains, and I also hold{" "}
            {percent(EQUITY_SHARE)} of the equity at the sale. The company pays the
            notes, including the travel reserve. That payment does not come out of commission.
            The management fee is on top of the commission. An
            outside broker is paid 8% of gross on the rooms that broker opens, which is not in
            this direct-room valuation. A temporary photobooth install splits its profit 50/50 and
            is not in these figures. Income that is not the booth is mine alone.
            EBITDA above
            is what a buyer would see if commission and the management fee end at the sale. If
            either continues, the buyer&apos;s EBITDA is lower by that amount, and the same factor
            produces a smaller company.
          </p>
          <p className="fine">
            Saratoga and Old Friend are not in these cases. Do not multiply either one by{" "}
            {EXIT_BOOTHS}.
          </p>
        </div>
      </div>
    </section>
  );
}
