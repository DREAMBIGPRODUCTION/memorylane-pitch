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
  PARTNER,
  percent,
} from "@/lib/deal";

export function Cover() {
  return (
    <header className="cover" id="offer">
      <div className="cover-main">
        <p className="brand">
          <span className="sq" aria-hidden="true" />
          {PARTNER}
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
            in about forty seconds. {PARTNER} comes in as Creative Strategist Officer, holding{" "}
            {percent(EQUITY_SHARE)} of the company. Dreamstate will bring the booth count up to{" "}
            {EXIT_BOOTHS}. Dreamstate has the right to install {EXIT_BOOTHS} booths. The{" "}
            {EXISTING_BOOTHS} already on the ground are not part of those {EXIT_BOOTHS}. The company
            cannot reassign that right. Other partners may work placements of their own. Those do
            not replace the {EXIT_BOOTHS} Dreamstate has the right to install. We handle logistics, custom work when a
            room needs it, and city management for the booths that stay. A temporary photobooth
            install splits its profit in half. Work for those clients that is not the booth,
            including real estate development and event production, stays with Dreamstate. The new
            machines are financed with hard
            money at {percent(LOAN_RATE)}, paid off in {HARD_MONEY_MONTHS_SHORT} to{" "}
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
          <p className="tier-line">More booths in this first raise</p>
        </div>
        <div className="tier rise-in">
          <p className="tier-rate">{EXIT_BOOTHS}</p>
          <p className="tier-line">The network we build, then sell</p>
        </div>
        <div className="tier rise-in is-top">
          <p className="tier-rate">{percent(EQUITY_SHARE)}</p>
          <p className="tier-line">Dreamstate equity, sold at the end of year {HOLD_YEARS}</p>
        </div>
      </aside>
    </header>
  );
}
