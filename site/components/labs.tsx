"use client";

import { useState } from "react";
import {
  CAPITAL,
  COMPANY_SHARE,
  EXISTING_BOOTHS,
  NEW_BOOTHS,
  PILOT_BOOTHS,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  PER_BOOTH_PLAN,
  RATE_LOW,
  RATE_LINE_20,
  RATE_LINE_HIGH,
  RATE_LINE_LOW,
  RATE_YEAR_20,
  VENUE_SHARE,
  fleetGross,
  locationEconomics,
  machineNetMonth,
  maintenanceMonth,
  money,
  months,
  percent,
  settleMachine,
} from "@/lib/deal";

function readAmount(value: string): number {
  const next = Number(value);
  return Number.isFinite(next) ? Math.max(0, next) : 0;
}

const PRESETS = [
  { label: "Base", value: PACE_BASE },
  { label: "Mid", value: PACE_MID },
  { label: "High", value: PACE_HIGH },
] as const;

const CARRY_EXAMPLE = settleMachine([
  { gross: 5_000, net: machineNetMonth(5_000) },
  { gross: 6_000, net: machineNetMonth(6_000) },
]);

export function CommissionLab() {
  const [monthly, setMonthly] = useState(PACE_BASE);
  const spot = locationEconomics(monthly * 12);
  const maint = maintenanceMonth(monthly);
  const net = machineNetMonth(monthly);
  const shown = spot.year.months;

  return (
    <div className="lab">
      <div className="lab-top">
        <div>
          <p className="readout-label">Company keeps this year</p>
          <p className="readout-keep">{money(spot.left)}</p>
        </div>
        <div className="readout-grid">
          <p>
            <span className="readout-label">Paid through the year</span>
            <strong>{money(spot.commission.fee)}</strong>
          </p>
          <p>
            <span className="readout-label">Rate on this pace</span>
            <strong>{percent(shown.find((month) => month.month === 12)?.rate ?? spot.year.rate)}</strong>
          </p>
        </div>
      </div>
      <dl className="bridge">
        <div>
          <dt>Gross this month</dt>
          <dd>{money(monthly)}</dd>
        </div>
        <div>
          <dt>Venue keeps {percent(VENUE_SHARE)}</dt>
          <dd>{money(monthly * VENUE_SHARE)}</dd>
        </div>
        <div>
          <dt>Company keeps {percent(COMPANY_SHARE)}</dt>
          <dd>{money(monthly * COMPANY_SHARE)}</dd>
        </div>
        <div>
          <dt>
            Maintenance · prints {money(maint.prints)}, cards {money(maint.cards)}, service{" "}
            {money(maint.service)}
          </dt>
          <dd>{money(maint.total)}</dd>
        </div>
        <div className="is-result">
          <dt>Machine net, the monthly base</dt>
          <dd>{money(net)}</dd>
        </div>
      </dl>
      <div className="ledger-wrap" tabIndex={0}>
        <table className="ledger">
          <caption className="sr-only">Twelve months of commission on one machine</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Net</th>
              <th scope="col">Base with carry</th>
              <th scope="col">Rate</th>
              <th scope="col">Paid this month</th>
              <th scope="col">Carries</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((month) => (
              <tr key={month.month}>
                <td>{month.month <= 12 ? month.month : "Next"}</td>
                <td>{money(month.net)}</td>
                <td>{money(month.base)}</td>
                <td>{percent(month.rate)}</td>
                <td>{money(month.fee)}</td>
                <td>{money(month.carryOut)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown.some((month) => month.month > 12) ? (
        <p className="fine">
          Next is the carry paid in a later month. It is included in the year total above.
        </p>
      ) : null}

      <label className="field">
        <span className="field-label">
          <span>Gross per month, same machine all year</span>
          <span>{money(monthly)}</span>
        </span>
        <input
          id="placement-range"
          type="range"
          min={PACE_BASE}
          max={PACE_HIGH}
          step={100}
          value={Math.min(Math.max(monthly, PACE_BASE), PACE_HIGH)}
          aria-valuetext={money(monthly)}
          onChange={(event) => setMonthly(readAmount(event.target.value))}
        />
      </label>
      <div className="presets" role="group" aria-label="Monthly gross presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="preset"
            aria-pressed={monthly === preset.value}
            onClick={() => setMonthly(preset.value)}
          >
            {preset.label} {money(preset.value)}
          </button>
        ))}
      </div>
      <p className="fine">
        Monthly gross sets the rate. The rate is paid on this month&apos;s machine net: the
        company&apos;s share minus that machine&apos;s expenses. Gross under {money(RATE_LINE_20)}{" "}
        pays {percent(RATE_LOW)} on up to {money(RATE_LINE_LOW)} of the net, and the rest carries.
        Carry does not raise the rate. Gross from {money(RATE_LINE_20)} until{" "}
        {money(RATE_LINE_HIGH)} pays 20% on the whole net. Gross of {money(RATE_LINE_HIGH)} or more
        pays 30% on the whole net. Once the year&apos;s gross reaches {money(RATE_YEAR_20)}, later
        months hold 20% when that month is not itself at the 30% line. At {money(PACE_HIGH)} every
        month is already at or above {money(RATE_LINE_HIGH)}, so the table stays at 30% and the
        hold does not apply. The rate above is that month&apos;s rate.
      </p>
      <h3 className="subhead">
        {money(5_000)} gross, then {money(6_000)}
      </h3>
      <p className="fine">
        Month 1 collects {money(5_000)}. Gross is under {money(RATE_LINE_20)} and the net is under{" "}
        {money(RATE_LINE_LOW)}, so the rate is {percent(RATE_LOW)} on the whole net and nothing
        carries. Month 2 collects {money(6_000)}. Gross has reached {money(RATE_LINE_20)} and is
        under {money(RATE_LINE_HIGH)}, so that month is 20% on the whole net.
      </p>
      <div className="ledger-wrap" tabIndex={0}>
        <table className="ledger">
          <caption className="sr-only">Five thousand dollar month, then a six thousand dollar month</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Net</th>
              <th scope="col">Base with carry</th>
              <th scope="col">Rate</th>
              <th scope="col">Paid this month</th>
              <th scope="col">Carries</th>
            </tr>
          </thead>
          <tbody>
            {CARRY_EXAMPLE.months.map((month) => (
              <tr key={month.month} className={month.rate >= 0.2 ? "hi" : undefined}>
                <td>{month.month}</td>
                <td>{money(month.net)}</td>
                <td>{money(month.base)}</td>
                <td>{percent(month.rate)}</td>
                <td>{money(month.fee)}</td>
                <td>{money(month.carryOut)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const FLOOR_PRESETS = [PACE_BASE, PACE_MID, PACE_HIGH] as const;

export function FleetLab() {
  const [booths, setBooths] = useState(NEW_BOOTHS);
  const [monthlyEach, setMonthlyEach] = useState(PACE_BASE);
  const fleet = fleetGross(booths, monthlyEach);
  const onProposal = booths === NEW_BOOTHS;

  return (
    <div className="lab">
      <div className="lab-top">
        <div>
          <p className="readout-label">Gross per month, these booths</p>
          <p className="readout-keep">{money(fleet.monthly)}</p>
        </div>
        <div className="readout-grid">
          <p>
            <span className="readout-label">Gross per year</span>
            <strong>{money(fleet.annual)}</strong>
          </p>
          <p>
            <span className="readout-label">Capital at {money(PER_BOOTH_PLAN)}</span>
            <strong>{money(fleet.capital)}</strong>
          </p>
        </div>
      </div>

      <label className="field" htmlFor="booth-count">
        <span className="field-label">
          <span>New booths</span>
          <span>{fleet.booths}</span>
        </span>
        <input
          id="booth-count"
          type="range"
          min={10}
          max={40}
          step={1}
          value={booths}
          onChange={(event) => setBooths(Number(event.target.value))}
        />
      </label>
      <label className="field" htmlFor="monthly-each">
        <span className="field-label">
          <span>Gross per booth, per month</span>
          <span>{money(monthlyEach)}</span>
        </span>
        <input
          id="monthly-each"
          type="range"
          min={PACE_BASE}
          max={PACE_HIGH}
          step={100}
          value={monthlyEach}
          onChange={(event) => setMonthlyEach(Number(event.target.value))}
        />
      </label>
      <div className="presets" role="group" aria-label="Monthly gross presets">
        {FLOOR_PRESETS.map((value) => (
          <button
            key={value}
            type="button"
            className="preset"
            aria-pressed={monthlyEach === value}
            onClick={() => setMonthlyEach(value)}
          >
            {money(value)}
          </button>
        ))}
      </div>
      <p className="fine">
        {money(fleet.capital)} of gross takes {months(fleet.monthsToCapital)} at this pace. The{" "}
        {EXISTING_BOOTHS} booths you have, at {money(monthlyEach)} each, are{" "}
        {money(fleet.existingMonthly)} a month, {money(fleet.existingAnnual)} a year.
        {onProposal
          ? ` This wave is ${NEW_BOOTHS} booths and ${money(CAPITAL)} of machines. The owners fund the first ${PILOT_BOOTHS}, ${money(PILOT_BOOTHS * PER_BOOTH_PLAN)}. The company borrows the other ${NEW_BOOTHS - PILOT_BOOTHS}. Commission is not used.`
          : ` The proposal on the table stays ${NEW_BOOTHS} booths and ${money(CAPITAL)} of machines. The owners fund the first 10. This row is a variation at the same ${money(PER_BOOTH_PLAN)} planning figure.`}
      </p>
      <p className="fine">
        This row is gross. The venue&apos;s share, maintenance, and commission come off location
        by location. A year of fleet gross is not one placement. The year-3 section runs that
        math on the full network.
      </p>
    </div>
  );
}
