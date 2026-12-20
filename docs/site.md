# Proposal site

Interactive proposal for Phil Tchahey at Memory Lane, from Dreamstate Ventures Inc. The terms live in [proposal.md](proposal.md). This file is how the page is built.

## Run

From `site/`:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## What the page is

Dreamstate comes in as Creative Strategist Officer and holds 20% of Memory Lane. Dreamstate will bring the booth count up to 200. Dreamstate has the right to install 200 booths. The 4 booths already on the ground are not part of those 200 and do not reduce that right. The company cannot reassign the right. Other partners may work placements of their own. Those do not replace the 200 Dreamstate has the right to install. This plan places the 196 new machines that take the count from 4 to 200. The product is the Memory Lane photo booth in the venue deck: self-service, tap to pay, four vintage-style photos, about 40 seconds, $10 a session. The job is logistics, manufacturing and custom experiences when a room needs them, and city management for booths that stay. Salespeople and extra brokers are paid from Dreamstate’s commission. Event teams and non-permanent installs are negotiated later. The new machines are financed with hard money at 14%, paid off in 6 to 9 months, and no sale of equity, and the company is sold at the end of year 3. Event shows are priced on `/events`, outside the year-3 evaluation.

The first 30 booths are about $300,000 of machines Memory Lane owns, plus $24,000 of travel drawn on the same notes. The company pays the machines, the travel, and the interest. Commission is not used. The lender does not take equity. Memory Lane follows Dreamstate’s direction in securing reasonable financing, according to the rate of growth and the ability to scale. Memory Lane furnishes the current finances, keeps accurate accounting, maintains the manufacturer, and keeps the software, the tracking, and the backend requests that make the systems scale. Dreamstate’s revenue during the hold is the commission plus the management fee. The equity at the sale is separate. The written set is on `/plan`: the one-pager, the projection sheets, the milestones, the draft agreement, and the full proposal.

There are two 80/20 splits on the page. Locations: the company keeps 80%, the venue keeps 20%. Equity: Dreamstate 20%, Memory Lane holders 80%. Commission comes out of each machine’s net: the company’s 80% minus that machine’s maintenance. It is not a share of gross.

## Map

| Anchor | Section |
| --- | --- |
| `#offer` | Cover. 4 booths today, 30 in this raise, 200 at the sale, 20% equity |
| `#booth` | The Memory Lane booth, the $16,000 deck model, Saratoga, and the Old Friend comparable |
| `#work` | Logistics, custom work, event installs negotiated later, brokers paid from commission |
| `#gate` | Signature before any introduction |
| `#rates` | Monthly 15 / 20 / 30 on machine net. Gross sets the rate. 20% at $6,000. 30% at $12,000 or more |
| `#dollars` | Base $4,000, mid $8,000, high $12,500. A $5,000 month, then a $6,000 month |
| `#path` | Signature to invoice. 20% equity. Management fee from month 6 |
| `#terms` | Plain-language terms, including both 80/20 splits and the year-3 sale |
| `#raise` | The $300,000 check, the fleet illustration, and the path from 34 booths to 200 |
| `#year3` | Company evaluation at a $5,000 monthly average, with base, mid, and high beside it, 3× / 4× / 5×, loan payoff, and book value |
| `#cities` | Eleven markets. Selecting a city shows why it is on the map |
| `#next` | The five asks |
| `/events` | Festivals, popups, and events. Load-in and load-out, truck out and back, rental fee, grant, return on the booth. Not in the valuation |
| `/plan` | 36-month order: months 1–6, 7–24, and the exit year. Monthly budget, commission revenue, low-end cash after install and hard money, milestones, and Dreamstate’s responsibilities. Links the current PDFs |

## Number rules

`site/lib/deal.ts` is the source for the calculators. `locationEconomics` prices one booth. `yearThree` prices the exit year.

- The booth price, photo count, session length, $16,000 deck model, $20,000 Saratoga first month, and $44,800 Old Friend figure come from the Memory Lane venue deck.
- The $30,000 Saratoga month and the $3,000–$5,000 floor come from operating results, not from that deck.
- Old Friend is a comparable. It is never added into a Memory Lane total.
- Saratoga is one booth. It is not multiplied by 30 or by 200.
- The base is monthly machine net: the company’s 80% of that machine’s gross, minus that machine’s maintenance, plus carry from the prior month. City overhead is not in the base.
- Monthly gross sets the rate. Under $6,000, 15% is paid on up to $4,000 of net and the rest carries. From $6,000 until $12,000, 20% is paid on the whole net. At $12,000 or more, 30% is paid on the whole net. Once the year’s gross reaches $72,000 ($6,000 × 12), later months hold 20%. 30% does not hold.
- At $4,000 and $5,000 of gross, machine net is under $4,000, so the month is 15% and nothing carries. A $5,000 gross month, then a $6,000 gross month, moves from 15% to 20%.
- Salespeople and extra brokers are paid from Dreamstate’s commission. Event teams and non-permanent installs are not in the rate.
- City overhead is $3,000 a city a month across 11 cities. It reduces EBITDA. It is not taken out of machine net before commission.
- The planning paces are $4,000, $8,000, and $12,500 a month. The company evaluation uses a $5,000 monthly average per booth. The $3,000–$5,000 range is what the booths already do.
- Maintenance defaults: $0.20 a print, a 3% card fee, $75 a booth a month. Planning figures, not an invoice.
- The year being valued assumes all 200 booths are in place for that full year. The company evaluation uses $5,000 gross per booth per month. The factor band is 3×, 4×, and 5× EBITDA, with 4× as the headline. EBITDA is after the venue share, maintenance, the city allowance, and commission. The 4 booths already on the ground are outside the agreement. Commission on them stays with Phil, because those placements were not made. They stay in the company totals, and the 20% covers the whole company, including those 4. They stay open to relocation if they are underperforming or resources are constrained, subject to the cancellation terms of their venue contracts. Commission is on the 196 machines this plan places.
- The loan finances 196 new booths at $10,000 plus a $168,000 travel reserve, $2,128,000 in all. The original 4 are treated as owned. The company pays the principal and the interest. Taken from commission: $0. The loan does not take equity. The note is hard money at 14% a year, interest-only, paid off in 6 to 9 months. 14% is a current planning rate, not a quote. Interest on that principal is $148,960 over 6 months and $223,440 over 9 months. The balance at the sale is $0.
- At the $5,000 average, exit-year commission is $1,190,700 on the 196 placed machines, the management fee is $216,000, and EBITDA is $6,297,300. 4× enterprise value is $25,189,200. Dreamstate’s 20% of that equity is $5,037,840. Commission during the hold is Dreamstate’s revenue and is not that equity.
- The 36-month plan at $5,000 produces $2,329,762.50 of commission and $503,000 of management fee. Dreamstate keeps $2,832,762.50. The company keeps $9,962,814.17. Together, $12,795,576.67. Once 200 booths are earning and the last note is paid, commission on the 196 placed machines is $99,225 a month and the fee is $18,000. The page rounds each figure to the nearest dollar. The projection PDF keeps cents.
- The low-end cash view uses $4,000 gross. It is not the company evaluation. A permanent install day is $500 for a crew of two plus $200 for the truck, three machines, so $700 / 3 a machine. The original 4 are not installed again and are not commissioned. 196 machines are $45,733.33, paid by the company, not out of commission and not out of the $10,000 allowance. Over 36 months the company keeps $7,197,381.17, Dreamstate keeps $2,323,455.50, and together that is $9,520,836.67. No month goes negative. Months 33–36 each leave the company $407,061 and Dreamstate $96,939. Install and the loan stay out of EBITDA.
- Replacement cost is 200 × $10,000. Book value assumes an even build over 3 years and 5-year straight-line depreciation. Asset value is not added to enterprise value.
- Equity value is the enterprise value. The hard-money note is paid off before the sale. Dreamstate’s result is 20% of that equity.
- Event shows are not in EBITDA. `/events` prices load-in, load-out, the truck out and back, a rental fee, a grant, and the return on the booth. The calculator opens on the sample show from the events sheet. The figures are not quotes.
- The headline EBITDA assumes commission ends at the sale. The page says so.
- The $300,000 is the value of the first 30 machines Memory Lane owns. It is not a fee to Dreamstate. The company pays that principal, the $24,000 of travel on the same notes, and the interest. Commission is not used.
- $10,000 a booth is a planning allowance. The page shows about $1,660,000 more, at that same allowance, to go from 34 booths to 200. The company pays those notes too. No equity is sold.
- The 200-booth gross rows that apply one monthly pace to every booth are illustrations of scale. The venue-deck pace is not the floor the current booths do.
- No venue, broker, or crew lead is named.

## Files

| Path | Role |
| --- | --- |
| `docs/proposal.md` | The proposal, including the year-3 tables |
| `docs/site.md` | This note |
| `site/lib/deal.ts` | Rates, maintenance, the loan, one location, and the exit year |
| `site/lib/plan.ts` | The 36-month placement, commission, loan schedule, and low-end cash |
| `site/lib/content.ts` | Navigation, cities, terms |
| `site/public/memory-lane-one-pager.pdf` | The one-page offer |
| `site/public/memory-lane-proposal.pdf` | The full proposal |
| `site/public/memory-lane-projections.pdf` | Projection sheets: paces, the exit year, and both 36-month cash schedules |
| `site/public/memory-lane-milestones.pdf` | Dreamstate’s milestones and minimum requirements |
| `site/public/memory-lane-agreement.pdf` | Draft agreement for counsel. Not legal advice. Not signed |
| `site/components/cover.tsx` | Opening |
| `site/components/partnership.tsx` | Booth, work, gate, rates, dollars, path, terms |
| `site/components/growth.tsx` | The build to 200, cities, close |
| `site/components/year3.tsx` | The exit-year valuation |
| `site/components/labs.tsx` | One-location commission calculator and the first-wave fleet calculator |

The venue deck used as the product reference is `Memory Lane Venue Deck (1).pdf` in the repo root.
