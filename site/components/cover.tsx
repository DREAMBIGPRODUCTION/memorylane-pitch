import {
  BRAND,
  EQUITY_SHARE,
  EXIT_BOOTHS,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  LOAN_RATE,
  EXISTING_BOOTHS,
  HOLD_YEARS,
  NEW_BOOTHS,
  PILOT_BOOTHS,
  percent,
} from "@/lib/deal";

export function Cover() {
  return (
    <header className="cover" id="offer">
      <div className="cover-main">
        <p className="brand">
          <span className="sq" aria-hidden="true" />
          Dreamstate
        </p>
        <div className="cover-copy rise-in">
          <p className="eyebrow">
            <span className="acc">Partnership for the exit</span>
          </p>
          <h1>
            Two hundred booths.
            <br />
            Then a sale.
          </h1>
          <p className="lede">
            Phil, {BRAND} already has the booth: walk up, tap to pay, four vintage-style photos
            in about forty seconds. I come in as Creative Strategist Officer.{" "}
            {percent(EQUITY_SHARE)} vests as the booths land, and it is fully vested at{" "}
            {EXIT_BOOTHS}. I will bring the booth count up to{" "}
            {EXIT_BOOTHS}. I have the right to install {EXIT_BOOTHS} booths. The{" "}
            {EXISTING_BOOTHS} already on the ground are not part of those {EXIT_BOOTHS}. The company
            cannot reassign that right. Other partners may work placements of their own. Those do
            not replace the {EXIT_BOOTHS} I have the right to install. I handle logistics, custom work when a
            room needs it, and city management for the booths that stay. A temporary photobooth
            install splits its profit in half. Work for those clients that is not the booth,
            including real estate development and event production, stays with me. The first{" "}
            {PILOT_BOOTHS} new booths are a Miami pilot the owners fund. The rest are financed with
            hard money at {percent(LOAN_RATE)}, paid off in {HARD_MONEY_MONTHS_SHORT} to{" "}
            {HARD_MONEY_MONTHS_LONG} months, and no sale of equity. The company is sold at the end
            of year {HOLD_YEARS}.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Prepared for</dt>
            <dd>Phil Tchahey</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>{BRAND}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Confidential</dd>
          </div>
        </dl>
      </div>
      <aside className="cover-rail" aria-label="The path to a sale">
        <p className="rail-label">The path</p>
        <div className="tier rise-in">
          <p className="tier-rate">{EXISTING_BOOTHS}</p>
          <p className="tier-line">Booths on the ground today</p>
        </div>
        <div className="tier rise-in">
          <p className="tier-rate">{NEW_BOOTHS}</p>
          <p className="tier-line">Wave 1, after a {PILOT_BOOTHS}-booth Miami pilot</p>
        </div>
        <div className="tier rise-in">
          <p className="tier-rate">{EXIT_BOOTHS}</p>
          <p className="tier-line">The network we build, then sell</p>
        </div>
        <div className="tier rise-in is-top">
          <p className="tier-rate">{percent(EQUITY_SHARE)}</p>
          <p className="tier-line">
            Fully vested at {EXIT_BOOTHS} booths, sold at the end of year {HOLD_YEARS}
          </p>
        </div>
      </aside>
    </header>
  );
}
