import {
  EQUITY_VESTING,
  EXISTING_BOOTH_RULE,
  LOAN_BILLING,
  LOAN_NOTE,
  PRETAX_NOTE,
  TRAVEL_STIPEND,
  WAVE_ONE,
} from "@/lib/content";
import {
  CAPITAL,
  CITY_COUNT,
  EQUITY_SHARE,
  EXIT_BOOTHS,
  EXISTING_BOOTHS,
  HARD_MONEY_MONTHS_LONG,
  HARD_MONEY_MONTHS_SHORT,
  LOAN_RATE,
  MANAGEMENT_FEE,
  MANAGEMENT_FEE_START,
  MANAGEMENT_FEE_STEP,
  MANAGEMENT_FEE_STREAK,
  MANAGEMENT_FEE_TRIGGER,
  LOAN_BOOTHS,
  LOAN_MACHINES,
  LOAN_PRINCIPAL,
  NEW_BOOTHS,
  PARTNER,
  PER_BOOTH_PLAN,
  PILOT_BOOTHS,
  PILOT_CAPITAL,
  PILOT_MIN_GROSS,
  PRIOR_ALL_LOAN,
  WAVE_LOAN_PRINCIPAL,
  SERVICE_RESERVE,
  TRAVEL_BUILD_MONTH,
  TRAVEL_ON_BUILD,
  TRAVEL_ON_FIRST,
  TRAVEL_RESERVE,
  TRAVEL_SHORT_MONTH,
  hardMoneyInterest,
  money,
  percent,
} from "@/lib/deal";

const placed = EXIT_BOOTHS - EXISTING_BOOTHS;
const machinePrincipal = placed * PER_BOOTH_PLAN;
const totalPrincipal = LOAN_PRINCIPAL;
const wavePrincipal = WAVE_LOAN_PRINCIPAL;
const pilotMachines = PILOT_CAPITAL;
const interestLong = hardMoneyInterest(totalPrincipal, LOAN_RATE, HARD_MONEY_MONTHS_LONG);
const interestShort = hardMoneyInterest(totalPrincipal, LOAN_RATE, HARD_MONEY_MONTHS_SHORT);
const waveInterest = hardMoneyInterest(wavePrincipal, LOAN_RATE, HARD_MONEY_MONTHS_LONG);

const articles: { title: string; body: string }[] = [
  {
    title: "1. Parties",
    body: `${PARTNER} ("Dreamstate") and Phil Tchahey, for Memory Lane ("Memory Lane"). Legal name of the Memory Lane company: ________________________________. State of formation: ________________. Notice addresses are inserted before signing.`,
  },
  {
    title: "2. Scope and independent contractor",
    body: `Dreamstate comes in as Creative Strategist Officer to place and operate Memory Lane photo booths and to help take the company to a sale at the end of year 3. Dreamstate is an independent contractor, not an employee, partner in a law sense, or agent who can bind Memory Lane beyond this agreement. Dreamstate will bring the booth count up to ${EXIT_BOOTHS} and has the right to install ${EXIT_BOOTHS} booths. The ${EXISTING_BOOTHS} booths already on the ground are not part of those ${EXIT_BOOTHS} and do not reduce that right. Memory Lane will not reassign the right. Other partners may place booths of their own. Those placements do not replace the ${EXIT_BOOTHS}. This plan places the ${placed} new machines that take the count from ${EXISTING_BOOTHS} to ${EXIT_BOOTHS}.`,
  },
  {
    title: "3. Booth supply and site approval",
    body: `${WAVE_ONE} Dreamstate does not install on a site Memory Lane has not approved in writing.`,
  },
  {
    title: "4. Commission",
    body: `Monthly gross sets the rate. The rate is paid on machine net: the company's 80% of what that machine collected, minus that machine's maintenance, plus any carry. Gross under $6,000 pays 15% on up to $4,000 of net, and the rest carries. Gross from $6,000 until $12,000 pays 20% on the whole net. Gross of $12,000 or more pays 30% on the whole net. Once the year's gross reaches $72,000, later months hold 20% unless that month is itself at 30%. Commission is invoiced within 15 days. It is not a share of the loan, and the notes are not taken from it. The ${EXISTING_BOOTHS} booths already on the ground are not commissioned.`,
  },
  {
    title: "5. Management fee",
    body: `From month ${MANAGEMENT_FEE_START}, Memory Lane pays Dreamstate ${money(MANAGEMENT_FEE)} a month on top of commission. Once company cash, before the fee, has stayed above ${money(MANAGEMENT_FEE_TRIGGER)} for ${MANAGEMENT_FEE_STREAK} consecutive months, the fee steps to ${money(MANAGEMENT_FEE_STEP)} a month and does not step back. The fee is on the commission invoice. It does not come out of commission, it does not buy equity, and it is not a loan payment.`,
  },
  {
    title: "6. Travel stipend",
    body: `${TRAVEL_STIPEND} This stipend is its own disbursement. It is not commission and it is not the management fee.`,
  },
  {
    title: "7. Milestone-vested equity",
    body: EQUITY_VESTING,
  },
  {
    title: "8. The four booths already on the ground",
    body: EXISTING_BOOTH_RULE,
  },
  {
    title: "9. Outside brokers",
    body: "A room an outside broker opens splits 75% to the company, 17% to the venue, and 8% to that broker. The 8% comes off gross as the booth collects. Commission is still paid on the company's net, and monthly gross still sets the rate. The broker is not also paid from Dreamstate's commission. Nothing is paid for recruiting another broker, and there is no fee to take part. Direct rooms stay 80% company and 20% venue.",
  },
  {
    title: "10. Events and work that is not the booth",
    body: "A temporary photobooth install is priced per show. Profit after labor, the truck, prints, and card fees splits 50% to Dreamstate and 50% to the company. Guest payments still pay the venue 20%. A show with no surplus pays no event share, and the loss stays with the company. Income in the same contract that is not the booth belongs to Dreamstate alone. It is not Memory Lane revenue and it is not an asset in the sale. Dreamstate may do real estate development and event production on its own account, including for clients of the company. That work is not a placement and it is not commissioned. Using the Memory Lane name on it takes a separate written yes.",
  },
  {
    title: "11. Twelve-month non-circumvention",
    body: "No venue, broker, or crew lead is introduced before both sides sign. After signing, a Memory Lane photobooth booking made with someone Dreamstate introduced, within 12 months of the introduction, is still commissioned, including a booking made without Dreamstate in the room. A conversation is not an introduction.",
  },
  {
    title: "12. Financing notes",
    body: `After the owner-funded Miami pilot, the remaining new booths are financed with hard money at ${percent(LOAN_RATE)} a year, interest-only. ${percent(LOAN_RATE)} is a planning rate, not a quote. The lender does not take equity. ${LOAN_BILLING} ${LOAN_NOTE} Machine cost on all ${placed} new booths is ${money(machinePrincipal)} at ${money(PER_BOOTH_PLAN)} each. Of that, ${money(pilotMachines)} is the owner-funded pilot and ${money(LOAN_MACHINES)} is on the notes, for ${LOAN_BOOTHS} booths. Travel stipend in the notes is ${money(TRAVEL_RESERVE)}. Total principal is ${money(totalPrincipal)}. Interest at the 9-month end is ${money(interestLong)}. Interest at the 6-month end is ${money(interestShort)}. The months 3 through 6 notes are ${money(wavePrincipal)}: ${money(CAPITAL - PILOT_CAPITAL)} of machines and ${money(TRAVEL_ON_FIRST)} of stipend. Nine-month interest on that wave is ${money(waveInterest)}. The company pays the principal and the interest. Commission is not used. The notes are retired before a sale at month 36. ${PRETAX_NOTE}`,
  },
  {
    title: "13. Confidentiality",
    body: "Each party keeps the other's non-public business, site list, and booth results confidential and uses them only to perform this agreement. A party may share them with counsel, accountants, and a prospective buyer or lender who agrees to keep them confidential, and when the law requires it. The duty lasts through the sale and for two years after, unless a figure has already become public without a breach.",
  },
  {
    title: "14. Termination and cure",
    body: "Either party may end this agreement for a material breach that is not cured within 30 days after written notice that describes the breach. A site declined in writing is not a breach. A vested equity tranche is not forfeited on termination, and there is no clawback. A sale or an early exit accelerates any unvested remainder in full. Amounts already earned, including commission, the fee, and a stipend already due, stay payable. Counsel may add a shorter cure for non-payment.",
  },
  {
    title: "15. Governing law",
    body: "New York law governs this agreement, without its conflict-of-law rules. The parties may strike New York and write another state here before signing: ________________. Venue for a dispute: state or federal courts located in New York County, unless the parties write a different venue: ________________.",
  },
];

export function AgreementPage() {
  return (
    <div className="shell events-shell">
      <header className="nav">
        <a className="nav-brand" href="/">
          <span className="sq" aria-hidden="true" />
          Dreamstate
        </a>
        <div className="nav-links">
          <a href="#master">Master</a>
          <a href="#exhibit-a">Exhibits</a>
          <a href="/memory-lane-agreement.pdf">PDF</a>
          <a href="/plan">Plan</a>
        </div>
        <p className="nav-foot">Agreement · Confidential · Dec 2026</p>
      </header>
      <main>
        <section className="chapter" id="master">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Agreement</span>
              <span className="acc">For signature</span>
            </p>
            <h1>Master agreement.</h1>
            <p className="deck">
              {PARTNER} and Phil Tchahey, for Memory Lane. One agreement for the Miami pilot, the
              rest of Wave 1, and the rollout to {EXIT_BOOTHS}. The four exhibits are part of this
              agreement. A marked change initialed by both sides controls over a printed line.
            </p>
            <div className="terms">
              {articles.map((article) => (
                <article className="term" key={article.title}>
                  <h3>{article.title}</h3>
                  <p>{article.body}</p>
                </article>
              ))}
              <article className="term" id="signatures">
                <h3>16. Signatures</h3>
                <p>
                  By signing, each party agrees to the master agreement and to Exhibits A, B, C,
                  and D. An unfilled blank in Article 1 or Article 15 is written in or struck
                  before the signature.
                </p>
                <p>
                  {PARTNER}
                  <br />
                  By: ________________________________
                  <br />
                  Name: ______________________________
                  <br />
                  Title: _____________________________
                  <br />
                  Date: ______________________________
                </p>
                <p>
                  Memory Lane
                  <br />
                  By: Phil Tchahey ____________________
                  <br />
                  Title: _____________________________
                  <br />
                  Date: ______________________________
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="chapter" id="exhibit-a">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Exhibit A</span>
              <span className="acc">Days 1 to 60</span>
            </p>
            <h2>Miami pilot. First {PILOT_BOOTHS} new booths.</h2>
            <p className="deck">
              Months 1 and 2, within 45 to 60 days. {PILOT_BOOTHS} booths in Miami. Each booth is
              placed at a {money(PILOT_MIN_GROSS)} a month minimum average gross target. That target,
              and the 45 to 60 day window, depend on Memory Lane supplying the {PILOT_BOOTHS} booths
              and approving submitted sites promptly. A written decline is not a missed placement.
              Dreamstate may relocate an underperforming pilot booth to a stronger approved venue.
              Travel stipend: {money(0)}. Machine cost: {money(pilotMachines)} ({PILOT_BOOTHS} times{" "}
              {money(PER_BOOTH_PLAN)}), paid by Memory Lane&apos;s owners. This exhibit is not a note,
              and it draws no interest.
            </p>
          </div>
        </section>

        <section className="chapter" id="exhibit-b">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Exhibit B</span>
              <span className="acc">Months 3 to 6</span>
            </p>
            <h2>Wave 1 completion. Next {NEW_BOOTHS - PILOT_BOOTHS} new booths.</h2>
            <p className="deck">
              The remaining {NEW_BOOTHS - PILOT_BOOTHS} booths are placed by month 6, reaching{" "}
              {NEW_BOOTHS} new booths and {EXISTING_BOOTHS + NEW_BOOTHS} total, if Memory Lane
              supplies the booths and approves sites promptly. The travel stipend starts in month 3
              at {money(TRAVEL_SHORT_MONTH)} a month, {money(TRAVEL_ON_FIRST)} in this window. The
              management fee of {money(MANAGEMENT_FEE)} a month starts in month {MANAGEMENT_FEE_START}.
              Reaching {NEW_BOOTHS} new booths vests the first 5%, and that tranche locks. The notes
              in this window are {money(wavePrincipal)}: {money(CAPITAL - PILOT_CAPITAL)} of machines
              and {money(TRAVEL_ON_FIRST)} of stipend. The owner-funded pilot is not in that figure.
              Nine-month interest on these notes is {money(waveInterest)}. {LOAN_BILLING}
            </p>
          </div>
        </section>

        <section className="chapter" id="exhibit-c">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Exhibit C</span>
              <span className="acc">Months 7 to 24</span>
            </p>
            <h2>National scale-up. Final {placed - NEW_BOOTHS} new booths.</h2>
            <p className="deck">
              {placed - NEW_BOOTHS} booths across up to {CITY_COUNT} cities, reaching {placed} new
              booths and {EXIT_BOOTHS} total. The travel stipend is {money(TRAVEL_BUILD_MONTH)} a
              month, {money(TRAVEL_ON_BUILD)} in this window. The management fee steps to{" "}
              {money(MANAGEMENT_FEE_STEP)} a month after {MANAGEMENT_FEE_STREAK} consecutive months
              with more than {money(MANAGEMENT_FEE_TRIGGER)} of company cash before the fee. Another
              7.5% vests at 100 total booths (12.5% vested). The last 7.5% vests at {EXIT_BOOTHS}{" "}
              total booths (the full {percent(EQUITY_SHARE)}). Each earned tranche locks. A sale or
              an early exit accelerates any unvested remainder in full.
            </p>
          </div>
        </section>

        <section className="chapter" id="exhibit-d">
          <div className="chapter-inner">
            <p className="eyebrow">
              <span>Exhibit D</span>
              <span className="acc">Rates and the notes</span>
            </p>
            <h2>Commission tiers, unit cost, and financing.</h2>
            <p className="deck">{PRETAX_NOTE}</p>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger">
                <caption>Commission on machine net</caption>
                <thead>
                  <tr>
                    <th scope="col">Monthly gross</th>
                    <th scope="col">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Under $6,000</td>
                    <td>15% on up to $4,000 of net. The rest carries.</td>
                  </tr>
                  <tr>
                    <td>$6,000 until $12,000</td>
                    <td>20% of the whole net.</td>
                  </tr>
                  <tr>
                    <td>$12,000 or more</td>
                    <td>30% of the whole net.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="fine">
              Machine net on a direct room is the company&apos;s 80% minus maintenance. Maintenance
              in this model is $0.20 a print, a 3% card fee, and {money(SERVICE_RESERVE)} a month.
              Those are planning figures.
            </p>
            <div className="ledger-wrap" tabIndex={0}>
              <table className="ledger">
                <caption>Financing schedule</caption>
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Hardware, per booth</td>
                    <td>{money(PER_BOOTH_PLAN)}</td>
                  </tr>
                  <tr>
                    <td>Machines, {placed} new booths</td>
                    <td>{money(machinePrincipal)}</td>
                  </tr>
                  <tr>
                    <td>Owner-funded pilot, {PILOT_BOOTHS} booths, not a note</td>
                    <td>{money(pilotMachines)}</td>
                  </tr>
                  <tr>
                    <td>Machines on the notes, {LOAN_BOOTHS} booths</td>
                    <td>{money(LOAN_MACHINES)}</td>
                  </tr>
                  <tr>
                    <td>Travel stipend, 36 months</td>
                    <td>{money(TRAVEL_RESERVE)}</td>
                  </tr>
                  <tr>
                    <td>Total principal</td>
                    <td>{money(totalPrincipal)}</td>
                  </tr>
                  <tr>
                    <td>Interest, 9 billing months at {percent(LOAN_RATE)}</td>
                    <td>{money(interestLong)}</td>
                  </tr>
                  <tr>
                    <td>Interest, 6 billing months at {percent(LOAN_RATE)}</td>
                    <td>{money(interestShort)}</td>
                  </tr>
                  <tr>
                    <td>Wave 1 principal</td>
                    <td>{money(wavePrincipal)}</td>
                  </tr>
                  <tr>
                    <td>Wave 1 interest, 9 billing months</td>
                    <td>{money(waveInterest)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="fine">
              {LOAN_BILLING} The company pays every dollar of principal and interest. Commission is
              not used. If the pilot had been borrowed with the rest, the notes would have been{" "}
              {money(PRIOR_ALL_LOAN)}.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
