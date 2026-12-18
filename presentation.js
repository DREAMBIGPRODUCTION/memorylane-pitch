const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pres.layout = "WIDE";
pres.title = "Placement Partnership — Phil Tchahey";
pres.author = "Dream Big Production";
pres.subject = "Commission partnership for photobooth placement and events teams";

const C = {
  bg: "F3EEE6",
  ink: "1C1714",
  soft: "3E3833",
  muted: "6F675F",
  accent: "C23B2E",
  accentSoft: "F6E4E0",
  rule: "D9D0C4",
  card: "FBF8F3",
  dark: "171412",
  dark2: "26211E",
  cream: "FBF8F3",
  white: "FFFFFF",
};

const F = "DejaVu Sans";

function shadow() {
  return { type: "outer", color: "1C1714", blur: 16, offset: 3, angle: 135, opacity: 0.08 };
}

function footer(slide, n) {
  slide.addText("DREAM BIG PRODUCTION", {
    x: 0.55, y: 7.12, w: 6.2, h: 0.22,
    fontFace: F, fontSize: 10, color: C.muted, margin: 0, charSpacing: 1.1,
  });
  slide.addText(String(n).padStart(2, "0") + "  /  08", {
    x: 8.3, y: 7.12, w: 4.48, h: 0.22,
    fontFace: F, fontSize: 10, color: C.muted, align: "right", margin: 0, charSpacing: 1.1,
  });
}

function eyebrow(slide, num, label) {
  slide.addText([
    { text: num + "     ", options: { color: C.muted } },
    { text: label, options: { color: C.accent } },
  ], {
    x: 0.55, y: 0.34, w: 12.2, h: 0.26,
    fontFace: F, fontSize: 12, margin: 0, charSpacing: 1.5,
  });
}

// ============================================================
// SLIDE 1 — Cover
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.95, y: 0, w: 4.383, h: 7.5,
    fill: { color: C.dark }, line: { color: C.dark },
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 0.48, w: 0.16, h: 0.16,
    fill: { color: C.accent }, line: { color: C.accent },
  });
  s.addText("DREAM BIG PRODUCTION", {
    x: 0.84, y: 0.42, w: 7.2, h: 0.28,
    fontFace: F, fontSize: 12, bold: true, color: C.ink, margin: 0, charSpacing: 1.3,
  });

  s.addText("COMMISSION PARTNERSHIP", {
    x: 0.55, y: 1.7, w: 7.9, h: 0.28,
    fontFace: F, fontSize: 13, color: C.accent, margin: 0, charSpacing: 1.8,
  });

  s.addText("Places that pay.\nTeams that install them.", {
    x: 0.55, y: 2.12, w: 8.05, h: 1.85,
    fontFace: F, fontSize: 36, bold: true, color: C.ink, margin: 0, valign: "top",
  });

  s.addText("Phil, I find profitable locations for your photobooths and build the events teams that install them. You pay a commission on what each placement brings in. You meet the contacts after we sign.", {
    x: 0.55, y: 4.2, w: 7.95, h: 1.25,
    fontFace: F, fontSize: 16, color: C.soft, margin: 0,
  });

  const metas = [
    { x: 0.55, k: "PREPARED FOR", v: "Phil Tchahey" },
    { x: 3.15, k: "DATE", v: "December 2026" },
    { x: 5.55, k: "STATUS", v: "Confidential" },
  ];
  metas.forEach((m) => {
    s.addText(m.k, {
      x: m.x, y: 5.85, w: 2.4, h: 0.22,
      fontFace: F, fontSize: 11, color: C.muted, margin: 0, charSpacing: 1.1,
    });
    s.addText(m.v, {
      x: m.x, y: 6.1, w: 2.4, h: 0.32,
      fontFace: F, fontSize: 15, color: C.ink, margin: 0,
    });
  });

  s.addText("THE COMMISSION", {
    x: 9.4, y: 0.55, w: 3.5, h: 0.24,
    fontFace: F, fontSize: 12, color: "C9B8AE", margin: 0, charSpacing: 1.6,
  });

  const tiers = [
    { y: 1.2, rate: "10%", line: "Up to $10,000", tone: C.cream },
    { y: 3.05, rate: "20%", line: "Over $10,000, up to $20,000", tone: C.cream },
    { y: 4.9, rate: "30%", line: "Over $20,000", tone: "F0A398" },
  ];
  tiers.forEach((t, i) => {
    if (i > 0) {
      s.addShape(pres.shapes.RECTANGLE, {
        x: 9.4, y: t.y - 0.28, w: 3.4, h: 0.01,
        fill: { color: "3A332F" }, line: { color: "3A332F" },
      });
    }
    s.addText(t.rate, {
      x: 9.4, y: t.y, w: 3.5, h: 0.72,
      fontFace: F, fontSize: 40, bold: true, color: t.tone, margin: 0,
    });
    s.addText(t.line, {
      x: 9.4, y: t.y + 0.72, w: 3.5, h: 0.4,
      fontFace: F, fontSize: 14, color: "E7DDD4", margin: 0,
    });
  });

  s.addNotes("Open on the order of the deal, not on a list of venues. Phil keeps the booths. You are paid only when a placement earns. Nothing is introduced until the commission agreement is signed. The rates on the right are the whole offer: 10% up to $10,000, 20% over $10,000 through $20,000, 30% over $20,000, on the full amount.");
}

// ============================================================
// SLIDE 2 — The work
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "02", "THE WORK");

  s.addText("Two jobs. One commission.", {
    x: 0.55, y: 0.72, w: 12.2, h: 0.5,
    fontFace: F, fontSize: 32, bold: true, color: C.ink, margin: 0,
  });
  s.addText("I am paid only when a placement brings money in. There is no retainer and no fee to start.", {
    x: 0.55, y: 1.3, w: 11.5, h: 0.36,
    fontFace: F, fontSize: 16, color: C.soft, margin: 0,
  });

  const cards = [
    {
      x: 0.55,
      n: "01",
      title: "Profitable locations",
      lines: [
        "I look for sites that can earn, not only sites that will say yes.",
        "I open the relationship with the venue.",
        "I stay with the install until the booth is in and taking money.",
      ],
    },
    {
      x: 6.95,
      n: "02",
      title: "Events teams",
      lines: [
        "I build the crew that installs the booth and runs the event.",
        "I brief them on the site, the gear, and the standard you expect.",
        "You are not assembling a new team for every location.",
      ],
    },
  ];

  cards.forEach((card) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: card.x, y: 1.9, w: 5.83, h: 3.72,
      fill: { color: C.card }, line: { color: C.card },
      shadow: shadow(),
    });
    s.addText(card.n, {
      x: card.x + 0.36, y: 2.1, w: 2, h: 0.32,
      fontFace: F, fontSize: 14, bold: true, color: C.accent, margin: 0, charSpacing: 1.2,
    });
    s.addText(card.title, {
      x: card.x + 0.36, y: 2.48, w: 5.1, h: 0.46,
      fontFace: F, fontSize: 22, bold: true, color: C.ink, margin: 0,
    });
    card.lines.forEach((line, i) => {
      const y = 3.18 + i * 0.72;
      s.addText(line, {
        x: card.x + 0.36, y, w: 5.1, h: 0.64,
        fontFace: F, fontSize: 15, color: C.soft, margin: 0,
      });
    });
  });

  s.addText("You keep the booths, the brand, and the yes or no on every site.", {
    x: 0.55, y: 5.82, w: 12.2, h: 0.36,
    fontFace: F, fontSize: 16, color: C.ink, margin: 0,
  });
  s.addText("A site you decline in writing is not commissioned. A placement that brings in nothing owes nothing.", {
    x: 0.55, y: 6.22, w: 12.2, h: 0.32,
    fontFace: F, fontSize: 14, color: C.muted, margin: 0,
  });

  footer(s, 2);
  s.addNotes("Do not linger on tactics. Two offers: locations that can earn, and the crew that installs them. Both are paid the same way, out of what the placement brings in. Stress that he keeps the machines and can decline a site at no cost.");
}

// ============================================================
// SLIDE 3 — The gate
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "03", "THE GATE");

  s.addText("No names until the contract is signed.", {
    x: 0.55, y: 0.72, w: 12.2, h: 0.52,
    fontFace: F, fontSize: 32, bold: true, color: C.ink, margin: 0,
  });
  s.addText("This is the point of the meeting. The book stays closed until the commission agreement is signed.", {
    x: 0.55, y: 1.34, w: 12.1, h: 0.36,
    fontFace: F, fontSize: 16, color: C.soft, margin: 0,
  });

  const steps = [
    { n: "01", t: "Agree the rates", d: "The 10, 20, and 30 schedule in this deck. We can change the definition of what a placement brings in. We do not skip the signature." },
    { n: "02", t: "Sign", d: "A short commission agreement between you and Dream Big Production. A conversation is not an introduction." },
    { n: "03", t: "Then I introduce", d: "Venues, the person at the venue, and the crew leads. That order does not change." },
  ];
  steps.forEach((step, i) => {
    const x = 0.55 + i * 4.2;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.95, w: 4.0, h: 3.15,
      fill: { color: C.card }, line: { color: C.card },
      shadow: shadow(),
    });
    s.addText(step.n, {
      x: x + 0.28, y: 2.14, w: 3.4, h: 0.32,
      fontFace: F, fontSize: 14, bold: true, color: C.accent, margin: 0, charSpacing: 1.2,
    });
    s.addText(step.t, {
      x: x + 0.28, y: 2.54, w: 3.44, h: 0.7,
      fontFace: F, fontSize: 22, bold: true, color: C.ink, margin: 0,
    });
    s.addText(step.d, {
      x: x + 0.28, y: 3.35, w: 3.44, h: 1.5,
      fontFace: F, fontSize: 14, color: C.soft, margin: 0,
    });
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 5.32, w: 12.23, h: 1.55,
    fill: { color: C.dark }, line: { color: C.dark },
  });
  s.addText("After we sign, a location or person I introduced stays commissioned.", {
    x: 0.85, y: 5.52, w: 11.6, h: 0.4,
    fontFace: F, fontSize: 18, bold: true, color: C.cream, margin: 0,
  });
  s.addText("That includes a booking you make with them later, without me in the room, during the 12 months after the introduction.", {
    x: 0.85, y: 6.02, w: 11.6, h: 0.55,
    fontFace: F, fontSize: 15, color: "E7DDD4", margin: 0,
  });

  footer(s, 3);
  s.addNotes("This is the slide to pause on. Say clearly that you will not share a venue, a contact, or a crew lead until the agreement is signed. The dark bar is the non-circumvent: if he books an introduced party within 12 months, the commission still applies.");
}

// ============================================================
// SLIDE 4 — Rates
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "04", "THE RATES");

  s.addText("The higher the return, the higher the rate.", {
    x: 0.55, y: 0.7, w: 12.2, h: 0.48,
    fontFace: F, fontSize: 30, bold: true, color: C.ink, margin: 0,
  });

  const rates = [
    {
      dark: false,
      rate: "10%",
      band: "$10,000 or less",
      body: "The floor. Every placement that brings money in starts here.",
    },
    {
      dark: false,
      rate: "20%",
      band: "Over $10,000, up to $20,000",
      body: "The whole placement moves to 20%. Not only the dollars above $10,000.",
    },
    {
      dark: true,
      rate: "30%",
      band: "Over $20,000",
      body: "The top rate, on the full amount that placement brings in.",
    },
  ];

  rates.forEach((r, i) => {
    const x = 0.55 + i * 4.2;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.42, w: 4.0, h: 3.28,
      fill: { color: r.dark ? C.dark : C.card },
      line: { color: r.dark ? C.dark : C.card },
      shadow: shadow(),
    });
    s.addText(r.rate, {
      x: x + 0.28, y: 1.62, w: 3.44, h: 0.78,
      fontFace: F, fontSize: 42, bold: true, color: r.dark ? "F0A398" : C.accent, margin: 0,
    });
    s.addText(r.band, {
      x: x + 0.28, y: 2.5, w: 3.44, h: 0.7,
      fontFace: F, fontSize: 16, bold: true, color: r.dark ? C.cream : C.ink, margin: 0,
    });
    s.addText(r.body, {
      x: x + 0.28, y: 3.3, w: 3.44, h: 1.1,
      fontFace: F, fontSize: 14, color: r.dark ? "E7DDD4" : C.soft, margin: 0,
    });
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 4.9, w: 12.23, h: 1.95,
    fill: { color: C.card }, line: { color: C.card },
  });
  s.addText("WHAT “BRINGS IN” MEANS", {
    x: 0.82, y: 5.08, w: 11.6, h: 0.24,
    fontFace: F, fontSize: 12, bold: true, color: C.accent, margin: 0, charSpacing: 1.2,
  });
  s.addText("Gross revenue you collect from that location over its first 12 months, or over a shorter contracted term. Every booth at that location counts together. The tier is set by the 12-month total. If a later month crosses a line, earlier invoices are reconciled to the new rate.", {
    x: 0.82, y: 5.4, w: 11.65, h: 1.2,
    fontFace: F, fontSize: 15, color: C.soft, margin: 0,
  });

  footer(s, 4);
  s.addNotes("Read the definition out loud. Brings in means gross revenue he collects, first 12 months, all booths at that location added together. The rate applies to the full amount, not as marginal bands. If the running total crosses $10,000 or $20,000 later, you true up the earlier invoices. Invite him to change the base before signing if gross or 12 months is wrong.");
}

// ============================================================
// SLIDE 5 — Dollars
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "05", "IN DOLLARS");

  s.addText("What you keep after the commission.", {
    x: 0.55, y: 0.68, w: 12.2, h: 0.46,
    fontFace: F, fontSize: 30, bold: true, color: C.ink, margin: 0,
  });

  const headerOpts = {
    fill: { color: C.dark },
    color: C.cream,
    fontFace: F,
    fontSize: 13,
    bold: true,
    align: "left",
    valign: "middle",
    margin: [8, 10, 8, 14],
    border: [
      { pt: 0, color: C.dark },
      { pt: 0, color: C.dark },
      { pt: 0, color: C.dark },
      { pt: 0, color: C.dark },
    ],
  };
  function cell(text, opts = {}) {
    const fill = opts.fill || C.card;
    return {
      text,
      options: {
        fill: { color: fill },
        color: opts.color || C.ink,
        fontFace: F,
        fontSize: 16,
        bold: !!opts.bold,
        align: "left",
        valign: "middle",
        margin: [8, 10, 8, 14],
        border: [
          { pt: 0, color: fill },
          { pt: 0, color: fill },
          { pt: 0.75, color: C.rule },
          { pt: 0, color: fill },
        ],
      },
    };
  }

  const table = [
    [
      { text: "Brings in", options: headerOpts },
      { text: "Rate", options: headerOpts },
      { text: "Commission", options: headerOpts },
      { text: "Left with you", options: headerOpts },
    ],
    [cell("$8,000"), cell("10%"), cell("$800"), cell("$7,200", { bold: true })],
    [cell("$15,000"), cell("20%"), cell("$3,000"), cell("$12,000", { bold: true })],
    [cell("$20,000"), cell("20%"), cell("$4,000"), cell("$16,000", { bold: true })],
    [
      cell("$30,000", { fill: C.accentSoft, bold: true }),
      cell("30%", { fill: C.accentSoft, color: C.accent, bold: true }),
      cell("$9,000", { fill: C.accentSoft }),
      cell("$21,000", { fill: C.accentSoft, bold: true }),
    ],
  ];

  s.addTable(table, {
    x: 0.55, y: 1.35, w: 12.23, h: 2.85,
    colW: [3.05, 2.15, 3.35, 3.68],
    fontFace: F,
    valign: "middle",
  });

  s.addText("“Left with you” is revenue after this commission and before your own costs: the booth, any venue split, labor, and travel. $20,000 is still 20%, because 30% starts over $20,000.", {
    x: 0.55, y: 4.4, w: 12.2, h: 0.7,
    fontFace: F, fontSize: 14, color: C.soft, margin: 0,
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 5.22, w: 12.23, h: 1.68,
    fill: { color: C.dark }, line: { color: C.dark },
  });
  s.addText("The step is sharp, and you should see it before you sign.", {
    x: 0.82, y: 5.4, w: 11.7, h: 0.34,
    fontFace: F, fontSize: 15, bold: true, color: C.cream, margin: 0,
  });
  s.addText("The new rate covers the full amount. At $20,000 the commission is $4,000. At $21,000 it is $6,300. Your remainder is ahead of the $20,000 remainder once the placement clears about $23,000, and it climbs from there.", {
    x: 0.82, y: 5.82, w: 11.7, h: 0.85,
    fontFace: F, fontSize: 14, color: "E7DDD4", margin: 0,
  });

  footer(s, 5);
  s.addNotes("Walk the four rows. At every shown tier he keeps the majority, and at $30,000 he keeps more dollars than at $20,000 even after the higher rate. Then say the honest part: because the rate hits the whole amount, $21,000 pays $6,300, and his remainder only beats the $20,000 remainder once the placement clears about $23,000. Better he hears it from you.");
}

// ============================================================
// SLIDE 6 — Path
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "06", "THE PATH");

  s.addText("From the signature to the invoice.", {
    x: 0.55, y: 0.7, w: 8.4, h: 0.5,
    fontFace: F, fontSize: 30, bold: true, color: C.ink, margin: 0,
  });

  const path = [
    { n: "1", t: "We sign", d: "The agreement is in place before any name is shared." },
    { n: "2", t: "I name the location and the crew", d: "You see the venue and the people who will install it." },
    { n: "3", t: "You approve the site", d: "A written no ends it. No commission on a site you decline." },
    { n: "4", t: "The team installs", d: "The booth goes in. It starts bringing money in." },
    { n: "5", t: "I invoice the tier it has reached", d: "Due 15 days after you collect. Reconciled if a later month crosses a line." },
  ];

  path.forEach((step, i) => {
    const y = 1.4 + i * 1.05;
    s.addShape(pres.shapes.OVAL, {
      x: 0.55, y: y + 0.08, w: 0.42, h: 0.42,
      fill: { color: i === 4 ? C.accent : C.dark },
      line: { color: i === 4 ? C.accent : C.dark },
    });
    s.addText(step.n, {
      x: 0.55, y: y + 0.14, w: 0.42, h: 0.32,
      fontFace: F, fontSize: 14, bold: true, color: C.cream, align: "center", margin: 0,
    });
    s.addText(step.t, {
      x: 1.2, y: y, w: 7.3, h: 0.32,
      fontFace: F, fontSize: 16, bold: true, color: C.ink, margin: 0,
    });
    s.addText(step.d, {
      x: 1.2, y: y + 0.32, w: 7.3, h: 0.32,
      fontFace: F, fontSize: 14, color: C.soft, margin: 0,
    });
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.85, y: 1.4, w: 3.93, h: 5.15,
    fill: { color: C.dark }, line: { color: C.dark },
  });
  s.addText("YOU STILL DECIDE", {
    x: 9.15, y: 1.68, w: 3.4, h: 0.28,
    fontFace: F, fontSize: 12, color: "C9B8AE", margin: 0, charSpacing: 1.2,
  });
  s.addText("Nothing is installed on a site you have not approved.", {
    x: 9.15, y: 2.15, w: 3.35, h: 1.15,
    fontFace: F, fontSize: 20, bold: true, color: C.cream, margin: 0,
  });
  s.addText("Your current locations and your current crews are outside this agreement. The commission covers placements I originate and the teams I build for them.", {
    x: 9.15, y: 3.5, w: 3.35, h: 1.7,
    fontFace: F, fontSize: 14, color: "E7DDD4", margin: 0,
  });
  s.addText("No equity.\nNo monthly fee.", {
    x: 9.15, y: 5.4, w: 3.35, h: 0.75,
    fontFace: F, fontSize: 16, bold: true, color: "F0A398", margin: 0,
  });

  footer(s, 6);
  s.addNotes("Walk 1 to 5. Stop on step 3: he approves every site, and a written decline is free. The panel is there so he hears that his existing book is not being commissioned, and that you are not asking for equity or a monthly fee.");
}

// ============================================================
// SLIDE 7 — Terms
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  eyebrow(s, "07", "THE CONTRACT");

  s.addText("The agreement, in plain words.", {
    x: 0.55, y: 0.68, w: 12.2, h: 0.46,
    fontFace: F, fontSize: 30, bold: true, color: C.ink, margin: 0,
  });

  const terms = [
    ["Parties", "Phil Tchahey, or the company he names, and Dream Big Production."],
    ["Scope", "Placements I originate, and the events teams I build to install and run them."],
    ["Rate", "10% at $10,000 or under. 20% over $10,000 through $20,000. 30% over $20,000. One rate on the full amount."],
    ["Base", "Gross revenue collected from that location in the first 12 months. Every booth there is counted."],
    ["Gate", "No venue, contact, or crew lead is introduced before both of us sign."],
    ["Follow-through", "A booking you make with someone I introduced, within 12 months, is still commissioned."],
    ["Pay", "Within 15 days of collection. Earlier invoices are reconciled when a tier is crossed."],
    ["Not in the deal", "Your current booths and crews. Sites you decline. Equity. A retainer. A fee when nothing comes in."],
  ];

  terms.forEach((term, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    const x = 0.55 + col * 6.4;
    const y = 1.35 + row * 1.28;
    s.addText(term[0].toUpperCase(), {
      x, y, w: 6.05, h: 0.24,
      fontFace: F, fontSize: 12, bold: true, color: C.accent, margin: 0, charSpacing: 1.0,
    });
    s.addText(term[1], {
      x, y: y + 0.28, w: 6.05, h: 0.82,
      fontFace: F, fontSize: 14, color: C.ink, margin: 0,
    });
  });

  footer(s, 7);
  s.addNotes("This is the page he can mark up. Read Gate and Follow-through slowly. If he wants net instead of gross, or the life of the site instead of 12 months, change it here before anyone is introduced. Say out loud that this deck is a proposal, not a lawyer’s document, and the signed agreement is what binds you.");
}

// ============================================================
// SLIDE 8 — Close
// ============================================================
{
  const s = pres.addSlide();
  s.background = { color: C.dark };

  s.addText("08     NEXT", {
    x: 0.55, y: 0.38, w: 12.2, h: 0.26,
    fontFace: F, fontSize: 12, color: "C9B8AE", margin: 0, charSpacing: 1.5,
  });

  s.addText("Sign. Then I open the book.", {
    x: 0.55, y: 0.85, w: 12.2, h: 0.62,
    fontFace: F, fontSize: 34, bold: true, color: C.cream, margin: 0,
  });

  const asks = [
    { n: "01", t: "Confirm the base", d: "Gross revenue collected, first 12 months, one rate on the full amount. Or tell me what to change." },
    { n: "02", t: "Sign the agreement", d: "Phil Tchahey and Dream Big Production. No introductions before that signature." },
    { n: "03", t: "I make the introductions", d: "The first locations, and the events teams that will install the booths." },
  ];
  asks.forEach((a, i) => {
    const y = 1.85 + i * 1.35;
    s.addText(a.n, {
      x: 0.55, y, w: 0.8, h: 0.4,
      fontFace: F, fontSize: 18, bold: true, color: "F0A398", margin: 0,
    });
    s.addText(a.t, {
      x: 1.55, y, w: 10.5, h: 0.38,
      fontFace: F, fontSize: 20, bold: true, color: C.cream, margin: 0,
    });
    s.addText(a.d, {
      x: 1.55, y: y + 0.42, w: 10.6, h: 0.5,
      fontFace: F, fontSize: 15, color: "E7DDD4", margin: 0,
    });
  });

  s.addText("Dream Big Production   ·   Prepared for Phil Tchahey   ·   December 2026", {
    x: 0.55, y: 6.55, w: 12.2, h: 0.26,
    fontFace: F, fontSize: 13, color: "C9B8AE", margin: 0,
  });
  s.addText("A proposal, not legal advice. The signed agreement is what binds us.", {
    x: 0.55, y: 6.88, w: 12.2, h: 0.24,
    fontFace: F, fontSize: 12, color: "8C827A", margin: 0,
  });

  s.addNotes("Close on the sequence and stop talking. Ask him to confirm the base or mark it up. Do not name a venue in the silence. If he wants to hear one example before signing, the answer is the same: the example comes after the agreement.");
}

pres.writeFile({ fileName: "/home/dbsu33/repos/photobooths/Phil-Tchahey-Placement-Partnership.pptx" })
  .then(() => console.log("wrote deck"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
