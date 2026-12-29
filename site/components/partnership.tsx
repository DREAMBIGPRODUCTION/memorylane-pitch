import { CommissionLab } from "@/components/labs";
import { EXISTING_BOOTH_RULE, terms } from "@/lib/content";
import {
  BRAND,
  COMPANY_SHARE,
  EQUITY_SHARE,
  EXISTING_BOOTHS,
  EXIT_BOOTHS,
  DECK_MODEL_MONTH,
  EVAL_MONTH,
  EVENT_PROFIT_SHARE,
  FLOOR_HIGH,
  FLOOR_LOW,
  OLD_FRIEND_MONTH,
  PACE_BASE,
  PACE_HIGH,
  PACE_MID,
  PARTNER,
  PHOTOS_PER_SESSION,
  BROKER_COMPANY_SHARE,
  BROKER_SHARE,
  BROKER_VENUE_SHARE,
  MANAGEMENT_FEE,
  MANAGEMENT_FEE_START,
  MANAGEMENT_FEE_STEP,
  MANAGEMENT_FEE_TRIGGER,
  RATE_LOW,
  RATE_LINE_20,
  RATE_LINE_HIGH,
  RATE_LINE_LOW,
  RATE_YEAR_20,
  RATE_YEAR_20_MONTH,
  SARATOGA_DECK_MONTH,
  SARATOGA_MONTH,
  SESSION_PRICE,
  SESSION_SECONDS,
  VENUE_SHARE,
  brokerMachineYear,
  locationEconomics,
  maintenanceMonth,
  money,
  percent,
} from "@/lib/deal";

const YEAR_MONTHS = [
  ["Base", PACE_BASE],
  ["Mid", PACE_MID],
  ["High", PACE_HIGH],
] as const;

export function Booth() {
  return (
    <section className="chapter" id="booth">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>02</span>
          <span className="acc">The booth</span>
        </p>
        <h2>The {BRAND} booth, as you already sell it.</h2>
        <p className="deck">
          A fully automated, self-service photo booth in a high-traffic room. A person walks up,
          taps to pay, and leaves with vintage-style photos. The experience is the product. The
          network is what we scale.
        </p>
        <div className="split">
          <article className="card">
            <p className="kicker">The session</p>
            <h3>
              {money(SESSION_PRICE)}. {PHOTOS_PER_SESSION} photos. About {SESSION_SECONDS}{" "}
              seconds.
            </h3>
            <p>
              Tap to pay. No attendant on the session. The venue deck prices it at{" "}
              {money(SESSION_PRICE)} for four photos.
            </p>
          </article>
          <article className="card">
            <p className="kicker">The room</p>
            <h3>Built for foot traffic.</h3>
            <p>
              The customers are already there. The booth glows, people stop, and the use is
              impulse. High-traffic locations, not a booth that waits to be booked.
            </p>
          </article>
          <article className="card">
            <p className="kicker">The model in the deck</p>
            <h3>{money(DECK_MODEL_MONTH)} a month.</h3>
            <p>
              Thursday through Sunday, 100 sessions a day, at {money(SESSION_PRICE)}. That is the
              pace printed in the {BRAND} venue deck. It is the model. It is not what every booth
              does today.
            </p>
          </article>
          <article className="card">
            <p className="kicker">What is already proven</p>
            <h3>Saratoga Race Course.</h3>
            <p>
              The deck reports {money(SARATOGA_DECK_MONTH)} in the first month there. You have
              also recorded a month at {money(SARATOGA_MONTH)}. The quiet booths do{" "}
              {money(FLOOR_LOW)} to {money(FLOOR_HIGH)}. Old Friend in New York, the comparable
              the deck cites, is about {money(OLD_FRIEND_MONTH)} a month. That number is theirs,
              not {BRAND}&apos;s.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section className="chapter" id="work">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>03</span>
          <span className="acc">The work</span>
        </p>
        <h2>What I take on.</h2>
        <p className="deck">
          The booth runs itself once it is placed. I build the system around it: getting booths to
          rooms, making a custom one when the standard booth is not enough, and staffing the cities
          that hold them.
        </p>
        <p className="deck">
          The background is technical production for events and festivals, and producing events in
          Miami. That is how the rooms get opened: the same way a show gets a site, a crew, and a
          yes. The eleven cities are markets where that work already travels. Venue partnerships
          are how rooms get opened on the way to about {EXIT_BOOTHS}. The Miami pilot is funded by
          the owners. The machines after that are financed with hard money, paid off in a few
          months, and no equity is sold. Names of
          partners and rooms stay off this page until the agreement is signed.
        </p>
        <div className="split">
          <article className="card">
            <p className="kicker">01</p>
            <h3>Logistics</h3>
            <p>Moving booths, installing them, supplying them, and keeping them online.</p>
            <p>A booth in a bad room gets moved. A booth that is down gets fixed.</p>
          </article>
          <article className="card">
            <p className="kicker">02</p>
            <h3>Manufacturing and custom experiences</h3>
            <p>The standard {BRAND} booth is the product we repeat.</p>
            <p>
              When a venue or a festival needs a different enclosure, or a one-off experience, we
              build that. We do it when it is necessary, not as a new product line.
            </p>
          </article>
          <article className="card">
            <p className="kicker">03</p>
            <h3>Event installs, half the profit</h3>
            <p>
              A temporary photobooth install splits its profit {percent(EVENT_PROFIT_SHARE)} /{" "}
              {percent(1 - EVENT_PROFIT_SHARE)}. Anything in that contract that is not the booth is
              my income.
            </p>
            <p>
              I also reserve the right to do real estate development and event production for these
              clients on my own account, outside {BRAND}. The show math is
              on the events page.{" "}
              <a className="text-link" href="/events">
                Price a show.
              </a>
            </p>
          </article>
          <article className="card">
            <p className="kicker">04</p>
            <h3>City teams</h3>
            <p>Each market gets management for the booths that stay.</p>
            <p>
              An outside broker is paid {percent(BROKER_SHARE)} of that machine&apos;s gross, off
              the top, as the booth collects. Direct rooms stay {percent(COMPANY_SHARE)} /{" "}
              {percent(VENUE_SHARE)}.
            </p>
          </article>
        </div>
        <div className="assurance">
          <p>You keep the booths, the {BRAND} name, and the yes or no on every site.</p>
          <p className="quiet">
            A site you decline in writing is not commissioned. A placement that brings in nothing
            owes nothing. There is no retainer before month {MANAGEMENT_FEE_START}. From that
            month the management fee is {money(MANAGEMENT_FEE)}, and it steps to{" "}
            {money(MANAGEMENT_FEE_STEP)} once company cash has stayed above{" "}
            {money(MANAGEMENT_FEE_TRIGGER)} for three months.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Gate() {
  return (
    <section className="chapter" id="gate">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>04</span>
          <span className="acc">The gate</span>
        </p>
        <h2>No names until the contract is signed.</h2>
        <p className="deck">
          This is the point of the meeting. The book stays closed until the agreement is signed.
        </p>
        <div className="steps">
          <article className="step">
            <p className="kicker">01</p>
            <h3>Agree the rates</h3>
            <p>
              The monthly 15, 20, and 30 schedule, on each machine&apos;s net, and the{" "}
              {percent(EQUITY_SHARE)} that vests at 30 new booths, at 100 total booths, and at 200
              total booths. We do not skip the signature.
            </p>
          </article>
          <article className="step">
            <p className="kicker">02</p>
            <h3>Sign</h3>
            <p>
              A short agreement between you, for {BRAND}, and {PARTNER}. A conversation is not an
              introduction.
            </p>
          </article>
          <article className="step">
            <p className="kicker">03</p>
            <h3>Then I introduce</h3>
            <p>Venues, the person at the venue, and the crew leads. That order does not change.</p>
          </article>
        </div>
        <div className="callout">
          <strong>After we sign, a location or person I introduced stays commissioned.</strong>
          <p>
            That includes a booking you make with them later, without me in the room, during the 12
            months after the introduction.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Rates() {
  return (
    <section className="chapter" id="rates">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>05</span>
          <span className="acc">The rates</span>
        </p>
        <h2>Monthly gross sets the rate.</h2>
        <p className="deck">
          The rate is paid on that machine&apos;s net: the company&apos;s share of what it
          collected, minus that machine&apos;s expenses, plus any carry. Gross under{" "}
          {money(RATE_LINE_20)} pays {percent(RATE_LOW)} on up to {money(RATE_LINE_LOW)} of the net,
          and the rest carries. Carry does not raise the rate. Gross from {money(RATE_LINE_20)}{" "}
          until {money(RATE_LINE_HIGH)} pays 20% on the whole net. Gross of {money(RATE_LINE_HIGH)}{" "}
          or more pays 30% on the whole net.
        </p>
        <div className="rate-list">
          <article className="rate-row">
            <p className="rate-num">{percent(RATE_LOW)}</p>
            <div>
              <h3>This month&apos;s gross is under {money(RATE_LINE_20)}</h3>
              <p>
                Paid on up to {money(RATE_LINE_LOW)} of the net. A {money(EVAL_MONTH)} gross month
                stays at {percent(RATE_LOW)}. The unpaid net carries only when the net base is above{" "}
                {money(RATE_LINE_LOW)}, and the carry does not move the month to 20%.
              </p>
            </div>
          </article>
          <article className="rate-row">
            <p className="rate-num">20%</p>
            <div>
              <h3>The month&apos;s gross reaches {money(RATE_LINE_20)}</h3>
              <p>
                Until gross reaches {money(RATE_LINE_HIGH)}, that month is 20% on the whole net,
                including any carry. Once the year&apos;s gross reaches {money(RATE_YEAR_20)},
                which is {money(RATE_YEAR_20_MONTH)} × 12, later months hold 20%.
              </p>
            </div>
          </article>
          <article className="rate-row is-top">
            <p className="rate-num">30%</p>
            <div>
              <h3>The month&apos;s gross reaches {money(RATE_LINE_HIGH)}</h3>
              <p>
                That month is paid at 30% on the whole net, including carry. A later smaller month
                does not stay at 30%. The year hold at 20% does not pull this month down.
              </p>
            </div>
          </article>
        </div>
        <div className="define">
          <p className="kicker">What the base is</p>
          <h3>Machine net, for the month.</h3>
          <p>
            A direct room is an {percent(COMPANY_SHARE)}/{percent(VENUE_SHARE)} split in the
            company&apos;s favor. Machine net is the company&apos;s share of what that machine
            collected, minus that machine&apos;s maintenance. Carry from last month is added. That
            sum is the base the rate is paid on. Monthly gross sets the rate. City-team overhead
            and the management fee are not in the base.
          </p>
          <p>
            Commission is paid every month, within 15 days. Each machine has its own base and its
            own carry. Session fees count. A festival grant or a commission for the installation
            counts, if you collect it on that machine, before the split. The rate is not applied
            to the fleet as one number, and it is not a percent of the capital. The company pays
            the notes on the new booths, principal and interest. That payment is not taken out of
            this commission. The {percent(EQUITY_SHARE)} vests in milestones. It is not granted at
            signing. Paying the notes does not vest a tranche and does not unwind one that has
            vested.
          </p>
        </div>
        <div className="define">
          <p className="kicker">Outside broker</p>
          <h3>
            {percent(BROKER_COMPANY_SHARE)} company, {percent(BROKER_VENUE_SHARE)} venue,{" "}
            {percent(BROKER_SHARE)} broker.
          </h3>
          <p>
            On a room an outside broker opens, the broker&apos;s {percent(BROKER_SHARE)} comes off
            gross as the booth collects. The venue keeps {percent(BROKER_VENUE_SHARE)}. The company
            keeps {percent(BROKER_COMPANY_SHARE)}, and maintenance comes out of that before the
            commission. Monthly gross still sets the rate. The broker is not also paid from the
            commission. A direct room stays {percent(COMPANY_SHARE)} / {percent(VENUE_SHARE)}.
            There is no fee to take part, and nothing is paid for recruiting another broker.
          </p>
          <BrokerTable />
        </div>
      </div>
    </section>
  );
}

function BrokerTable() {
  const rows = [
    ["Base", PACE_BASE],
    ["Average", EVAL_MONTH],
    ["Mid", PACE_MID],
    ["High", PACE_HIGH],
  ].map(([label, monthly]) => ({
    label: String(label),
    monthly: Number(monthly),
    broker: brokerMachineYear(Number(monthly)),
    direct: locationEconomics(Number(monthly) * 12),
  }));

  return (
    <div className="ledger-wrap" tabIndex={0}>
      <table className="ledger wide">
        <caption className="sr-only">
          One broker-opened machine for a year at four monthly gross figures
        </caption>
        <thead>
          <tr>
            <th scope="col">Pace</th>
            <th scope="col">Year gross</th>
            <th scope="col">Broker {percent(BROKER_SHARE)}</th>
            <th scope="col">Venue {percent(BROKER_VENUE_SHARE)}</th>
            <th scope="col">Company {percent(BROKER_COMPANY_SHARE)}</th>
            <th scope="col">Commission</th>
            <th scope="col">Company keeps</th>
            <th scope="col">Direct room keeps</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>{money(row.broker.company + row.broker.venue + row.broker.broker)}</td>
              <td>{money(row.broker.broker)}</td>
              <td>{money(row.broker.venue)}</td>
              <td>{money(row.broker.company)}</td>
              <td>{money(row.broker.commission)}</td>
              <td>{money(row.broker.companyKeeps)}</td>
              <td>{money(row.direct.left)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fine">
        One machine, one year. Company keeps is after maintenance and commission. Direct room
        keeps is the same gross on an {percent(COMPANY_SHARE)}/{percent(VENUE_SHARE)} room. The
        broker column is paid as the booth collects. It is not a balance the company owes.
      </p>
    </div>
  );
}

export function Dollars() {
  const years = YEAR_MONTHS.map(([label, monthly]) => ({
    label,
    monthly,
    ...locationEconomics(monthly * 12),
  }));
  const baseMaint = maintenanceMonth(PACE_BASE);

  return (
    <section className="chapter" id="dollars">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>06</span>
          <span className="acc">In dollars</span>
        </p>
        <h2>What the company keeps.</h2>
        <p className="deck">
          One machine, twelve months at the same gross. Base is {money(PACE_BASE)} a month, mid is{" "}
          {money(PACE_MID)}, high is {money(PACE_HIGH)}. Commission is paid each month on that
          machine&apos;s net. Monthly gross sets the rate. 20% starts when gross reaches{" "}
          {money(RATE_LINE_20)}. 30% starts when gross reaches {money(RATE_LINE_HIGH)}.
        </p>
        <div className="ledger-wrap" tabIndex={0}>
          <table className="ledger wide">
            <caption className="sr-only">
              One machine for a year at the base, mid, and high monthly gross
            </caption>
            <thead>
              <tr>
                <th scope="col">Pace</th>
                <th scope="col">Per month</th>
                <th scope="col">Year gross</th>
                <th scope="col">Venue {percent(VENUE_SHARE)}</th>
                <th scope="col">Company {percent(COMPANY_SHARE)}</th>
                <th scope="col">Maintenance</th>
                <th scope="col">Machine net</th>
                <th scope="col">Commission</th>
                <th scope="col">Company keeps</th>
              </tr>
            </thead>
            <tbody>
              {years.map((row) => (
                <tr key={row.label} className={row.monthly === PACE_BASE ? "hi" : undefined}>
                  <td>{row.label}</td>
                  <td>{money(row.monthly)}</td>
                  <td>{money(row.annualGross)}</td>
                  <td>{money(row.venue)}</td>
                  <td>{money(row.company)}</td>
                  <td>{money(row.maintenance)}</td>
                  <td>{money(row.pool)}</td>
                  <td>{money(row.commission.fee)}</td>
                  <td>{money(row.left)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">
          At the base, {money(PACE_BASE)} a month, maintenance is {money(baseMaint.prints)} of
          prints, {money(baseMaint.cards)} of card fees, and {money(baseMaint.service)} of service
          reserve: {money(baseMaint.total)} a machine a month. Prints are planned at twenty cents,
          cards at 3%. Those are planning figures, not an invoice. At the base and at the{" "}
          {money(EVAL_MONTH)} average, gross is under {money(RATE_LINE_20)} and machine net is under{" "}
          {money(RATE_LINE_LOW)}, so the month is {percent(RATE_LOW)} and nothing carries. At mid,
          gross has reached {money(RATE_LINE_20)} and is under {money(RATE_LINE_HIGH)}, so the month
          is 20% on the whole net. At {money(PACE_HIGH)}, gross is at or above{" "}
          {money(RATE_LINE_HIGH)}, so the month is 30% on the whole net. Each month in
          the calculator is rounded to the nearest dollar. The commission column is the year&apos;s
          sum before that rounding. The booths already running do {money(FLOOR_LOW)} to{" "}
          {money(FLOOR_HIGH)}.
        </p>
        <CommissionLab />
      </div>
    </section>
  );
}

export function Path() {
  const steps = [
    ["We sign", "The agreement is in place before any name is shared."],
    ["I name the location and the crew", "You see the venue and the people who will install it."],
    ["You approve the site", "A written no ends it. No commission on a site you decline."],
    ["The team installs", "The booth goes in. It starts bringing money in."],
    [
      "I invoice the month",
      `Due 15 days after the month's collection. While the rate is ${percent(RATE_LOW)}, dollars over ${money(RATE_LINE_LOW)} of net are on the next month's invoice.`,
    ],
  ];

  return (
    <section className="chapter" id="path">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>07</span>
          <span className="acc">The path</span>
        </p>
        <h2>From the signature to the invoice.</h2>
        <div className="path-layout">
          <ol className="path">
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span className="bubble">{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="decide">
            <p className="kicker">You still decide</p>
            <h3>Nothing is installed on a site you have not approved.</h3>
            <p>
              {EXISTING_BOOTH_RULE} Your current locations and your current crews are outside this
              agreement too. Commission covers the placements I install and the teams I build for
              the booths that stay. The install right is in the offer. Monthly gross sets the rate.
              The rate is paid on that machine&apos;s net.
              An outside broker is paid {percent(BROKER_SHARE)} of gross on the rooms that broker
              opens, and is not paid again from this commission.
            </p>
            <p className="no-fee">
              {percent(EQUITY_SHARE)} of the company.
              <br />
              {money(MANAGEMENT_FEE)} a month from month {MANAGEMENT_FEE_START}.
            </p>
            <p>
              <a className="text-link" href="/plan">
                The 36-month budget and the milestones.
              </a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Terms() {
  return (
    <section className="chapter" id="terms">
      <div className="chapter-inner reveal">
        <p className="eyebrow">
          <span>08</span>
          <span className="acc">The contract</span>
        </p>
        <h2>The agreement, in plain words.</h2>
        <p className="deck">
          Commission is paid monthly on each machine&apos;s net. Equity vests up to{" "}
          {percent(EQUITY_SHARE)} and is fully vested at 200 booths. The master agreement and the
          four exhibits are on the <a className="text-link" href="/agreement">agreement page</a>.
          If a definition is wrong, change it here, before anyone is introduced.
        </p>
        <div className="terms">
          {terms.map((term) => (
            <article className="term" key={term.label}>
              <h3>{term.label}</h3>
              <p>{term.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
