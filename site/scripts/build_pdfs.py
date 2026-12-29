#!/usr/bin/env python3
"""Branded Memory Lane documents. Figures come from /tmp/proposal-data.json."""

import json
from pathlib import Path

from reportlab.lib.colors import Color, white
from reportlab.lib.enums import TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas as pdfcanvas
from reportlab.platypus import (
    BaseDocTemplate,
    CondPageBreak,
    Frame,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

pdfmetrics.registerFont(TTFont("DejaVu", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DejaVuBold", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Serif", "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"))
pdfmetrics.registerFont(TTFont("SerifBold", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"))

INK = Color(0.09, 0.08, 0.07)
ACCENT = Color(0.76, 0.23, 0.18)
PAPER = Color(0.973, 0.953, 0.929)
CARD = Color(0.984, 0.973, 0.953)
RULE = Color(0.85, 0.82, 0.76)
MUTED = Color(0.36, 0.33, 0.31)
OK = Color(0.18, 0.38, 0.28)

OUT = Path("/home/dbsu33/repos/photobooths/site/public")
DATA = json.loads(Path("/tmp/proposal-data.json").read_text())
EVAL = DATA["eval"]
LOW = DATA["low"]
YEAR = EVAL["year"]
PRETAX = "All revenue, EBITDA, and cash figures are shown pre-tax."


def money(n: float) -> str:
    n = round(float(n) + 1e-9, 2)
    if abs(n - round(n)) < 0.001:
        return f"${n:,.0f}"
    return f"${n:,.2f}"


def total(months, key):
    return sum(m[key] for m in months)


def styles():
    s = {}
    s["h1"] = ParagraphStyle(
        "h1", fontName="SerifBold", fontSize=16, leading=19, textColor=INK, spaceAfter=6, spaceBefore=2,
    )
    s["h2"] = ParagraphStyle(
        "h2", fontName="DejaVuBold", fontSize=11, leading=14, textColor=ACCENT, spaceBefore=10, spaceAfter=3,
    )
    s["body"] = ParagraphStyle(
        "body", fontName="DejaVu", fontSize=9, leading=12.2, textColor=INK, alignment=TA_JUSTIFY, spaceAfter=6,
    )
    s["fine"] = ParagraphStyle(
        "fine", fontName="DejaVu", fontSize=8, leading=10.4, textColor=MUTED, spaceAfter=6,
    )
    s["cell"] = ParagraphStyle("cell", fontName="DejaVu", fontSize=7.2, leading=9, textColor=INK)
    s["cellb"] = ParagraphStyle("cellb", fontName="DejaVuBold", fontSize=7.2, leading=9, textColor=white)
    s["cellr"] = ParagraphStyle("cellr", fontName="DejaVu", fontSize=7.2, leading=9, textColor=INK, alignment=TA_RIGHT)
    s["cellbr"] = ParagraphStyle(
        "cellbr", fontName="DejaVuBold", fontSize=7.2, leading=9, textColor=white, alignment=TA_RIGHT,
    )
    s["kicker"] = ParagraphStyle(
        "kicker", fontName="DejaVu", fontSize=8, leading=11, textColor=ACCENT, spaceAfter=2,
    )
    s["title"] = ParagraphStyle(
        "title", fontName="SerifBold", fontSize=22, leading=26, textColor=INK, spaceAfter=8,
    )
    s["li"] = ParagraphStyle("li", fontName="DejaVu", fontSize=9, leading=12, textColor=INK)
    s["tiny"] = ParagraphStyle("tiny", fontName="DejaVu", fontSize=6.6, leading=8, textColor=INK)
    s["tinyb"] = ParagraphStyle("tinyb", fontName="DejaVuBold", fontSize=6.6, leading=8, textColor=white)
    s["tinyr"] = ParagraphStyle("tinyr", fontName="DejaVu", fontSize=6.6, leading=8, textColor=INK, alignment=TA_RIGHT)
    s["tinybr"] = ParagraphStyle("tinybr", fontName="DejaVuBold", fontSize=6.6, leading=8, textColor=white, alignment=TA_RIGHT)
    return s


S = styles()


def P(text, style="body"):
    return Paragraph(text, S[style])


def bullets(items):
    flow = []
    for item in items:
        flow.append(ListItem(Paragraph(item, S["li"]), leftIndent=12, bulletColor=ACCENT))
    return ListFlowable(
        flow, bulletType="bullet", start="•", leftIndent=14,
        bulletFontName="DejaVu", bulletFontSize=8, spaceBefore=1, spaceAfter=6,
    )


def paint(canvas, doc, footer):
    canvas.saveState()
    canvas.setFillColor(PAPER)
    canvas.rect(0, 0, doc.pagesize[0], doc.pagesize[1], fill=1, stroke=0)
    canvas.setFillColor(INK)
    canvas.rect(0, doc.pagesize[1] - 28, doc.pagesize[0], 28, fill=1, stroke=0)
    canvas.setFillColor(ACCENT)
    canvas.rect(0, doc.pagesize[1] - 32, doc.pagesize[0], 4, fill=1, stroke=0)
    canvas.setFillColor(white)
    canvas.setFont("DejaVu", 8)
    canvas.drawString(doc.leftMargin, doc.pagesize[1] - 18, "Dreamstate Ventures Inc.  ·  Memory Lane")
    canvas.drawRightString(doc.pagesize[0] - doc.rightMargin, doc.pagesize[1] - 18, "Confidential  ·  December 2026")
    canvas.setFillColor(ACCENT)
    canvas.rect(0, 0, doc.pagesize[0], 4, fill=1, stroke=0)
    canvas.setFillColor(MUTED)
    canvas.setFont("DejaVu", 7.5)
    canvas.drawString(doc.leftMargin, 14, footer)
    canvas.drawRightString(doc.pagesize[0] - doc.rightMargin, 14, str(doc.page))
    canvas.restoreState()


def doc_template(path, pagesize, footer, margins=(0.68 * inch, 0.68 * inch, 0.72 * inch, 0.52 * inch)):
    left, right, top, bottom = margins
    width, height = pagesize

    def on_page(canvas, doc):
        paint(canvas, doc, footer)

    frame = Frame(
        left, bottom + 8, width - left - right, height - top - bottom - 16, id="main", showBoundary=0,
    )
    document = BaseDocTemplate(
        str(path),
        pagesize=pagesize,
        title=path.stem.replace("-", " "),
        author="Dreamstate Ventures Inc.",
    )
    document.addPageTemplates([PageTemplate(id="main", frames=[frame], onPage=on_page)])
    return document


def table(rows, widths, pad=3, compact=False):
    data = []
    for r_i, row in enumerate(rows):
        styled = []
        for c_i, cell in enumerate(row):
            if compact:
                if r_i == 0:
                    style = "tinyb" if c_i == 0 else "tinybr"
                else:
                    style = "tiny" if c_i == 0 else "tinyr"
            elif r_i == 0:
                style = "cellb" if c_i == 0 else "cellbr"
            else:
                style = "cell" if c_i == 0 else "cellr"
            styled.append(Paragraph(str(cell), S[style]))
        data.append(styled)
    grid = Table(data, colWidths=widths, repeatRows=1)
    grid.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), INK),
        ("TEXTCOLOR", (0, 0), (-1, 0), white),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 3),
        ("RIGHTPADDING", (0, 0), (-1, -1), 3),
        ("TOPPADDING", (0, 0), (-1, -1), pad),
        ("BOTTOMPADDING", (0, 0), (-1, -1), pad),
        ("LINEBELOW", (0, 1), (-1, -2), 0.25, RULE),
        ("BACKGROUND", (0, 1), (-1, -2), CARD),
        ("BACKGROUND", (0, -1), (-1, -1), Color(0.93, 0.90, 0.86)),
        ("FONTNAME", (0, -1), (-1, -1), "DejaVuBold"),
    ]))
    return grid


def section(story, title):
    story.append(CondPageBreak(88))
    story.append(P(title, "h2"))


def wrap(text, font, size, width):
    lines, cur = [], ""
    for word in text.split():
        trial = word if not cur else f"{cur} {word}"
        if pdfmetrics.stringWidth(trial, font, size) <= width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def draw_paragraph(c, text, x, y, width, font="DejaVu", size=8.4, leading=11, color=INK):
    for line in wrap(text, font, size, width):
        c.setFillColor(color)
        c.setFont(font, size)
        c.drawString(x, y, line)
        y -= leading
    return y


def one_pager(path: Path):
    width, height = letter
    c = pdfcanvas.Canvas(str(path), pagesize=letter)
    c.setTitle("Memory Lane, one page")
    c.setAuthor("Dreamstate Ventures Inc.")
    c.setFillColor(PAPER)
    c.rect(0, 0, width, height, fill=1, stroke=0)
    c.setFillColor(INK)
    c.rect(0, height - 46, width, 46, fill=1, stroke=0)
    c.setFillColor(ACCENT)
    c.rect(0, height - 50, width, 4, fill=1, stroke=0)
    c.setFillColor(white)
    c.setFont("DejaVu", 8)
    c.drawString(32, height - 18, "DREAMSTATE VENTURES INC.")
    c.setFont("SerifBold", 15)
    c.drawString(32, height - 36, "Memory Lane  ·  one page")
    c.setFont("DejaVu", 8)
    c.drawRightString(width - 32, height - 20, "For Phil Tchahey")
    c.drawRightString(width - 32, height - 34, "December 2026  ·  Confidential")

    y = height - 68
    y = draw_paragraph(
        c,
        "I come in as Creative Strategist Officer. I will bring the booth count up to 200. I have the right to install 200 booths. The 4 already on the ground are not part of those 200, and the company cannot reassign that right. This plan places 196 new machines. The 20% is not granted at signing. 5% vests at 30 new booths, another 7.5% at 100 total booths (12.5% vested), and the last 7.5% at 200 total booths. A vested tranche locks. There is no clawback. A sale or an early exit accelerates whatever is still unvested. Commission on the 4 stays with you. The 20% covers the whole company, including those 4, and they stay open to relocation if there is a better plan and they are underperforming or resources are lacking, within the venue contract.",
        32, y, width - 64, size=8.2, leading=10.6,
    )
    y -= 8

    chips = [
        ("4", "On the ground"),
        ("10", "Miami pilot, days 1 to 60"),
        ("30", "New booths by month 6"),
        ("200", "Then a sale"),
    ]
    chip_w = (width - 64 - 18) / 4
    for i, (num, label) in enumerate(chips):
        x = 32 + i * (chip_w + 6)
        c.setFillColor(CARD)
        c.roundRect(x, y - 46, chip_w, 46, 4, fill=1, stroke=0)
        c.setFillColor(ACCENT)
        c.rect(x, y - 46, 3, 46, fill=1, stroke=0)
        c.setFillColor(INK)
        c.setFont("SerifBold", 16)
        c.drawString(x + 12, y - 22, num)
        c.setFillColor(MUTED)
        c.setFont("DejaVu", 7.2)
        c.drawString(x + 12, y - 36, label)
    y -= 60

    left_w = (width - 76) / 2
    right_x = 32 + left_w + 12
    blocks = [
        (32, "Wave 1", "Months 1 and 2: 10 booths in Miami within 45 to 60 days, at a $4,000 a month minimum average gross target, if you supply those 10 booths. The owners fund that $80,000. It is not a loan. Travel stipend is $0. Months 3 to 6 place the next 20 on the notes. A written no is not a missed booth. Once the pilot proves out, the agreement continues through Wave 1 and the rollout to 200."),
        (right_x, "What I am paid", "Commission follows monthly gross, on each new machine's net. Under $6,000: 15% on up to $4,000 of net, and the rest carries. From $6,000 until $12,000: 20% on the whole net. At $12,000 or more: 30% on the whole net. From month 6 the fee is $12,500, then $18,000 after three months of company cash above $200,000. The travel stipend is separate: $0, then $4,000 a month, then $8,000 a month, paid to Dreamstate."),
    ]
    bottom = y
    for x, title, body in blocks:
        c.setFillColor(ACCENT)
        c.setFont("DejaVuBold", 8)
        c.drawString(x, y, title.upper())
        bottom = min(bottom, draw_paragraph(c, body, x, y - 14, left_w, size=8, leading=10.4))
    y = bottom - 12

    rows = [
        ["Window", "New booths", "Stipend", "On the notes"],
        ["Months 1 to 2, owners", "10", "$0", "$0"],
        ["Months 3 to 6", "20", "$16,000", "$176,000"],
        ["Months 7 to 24", "166", "$144,000", "$1,472,000"],
        ["Notes, 186 booths", "186", "$160,000", "$1,648,000"],
    ]
    col_w = [170, 90, 90, 120]
    row_h = 16
    table_h = row_h * len(rows)
    c.setFillColor(INK)
    for i, row in enumerate(rows):
        yy = y - i * row_h
        if i == 0:
            c.setFillColor(INK)
            c.rect(32, yy - 12, sum(col_w), row_h, fill=1, stroke=0)
            c.setFillColor(white)
            c.setFont("DejaVuBold", 7.4)
        else:
            c.setFillColor(CARD if i % 2 else Color(0.965, 0.95, 0.93))
            c.rect(32, yy - 12, sum(col_w), row_h, fill=1, stroke=0)
            c.setFillColor(INK)
            c.setFont("DejaVu", 7.4)
        x = 36
        for j, cell in enumerate(row):
            if j == 0:
                c.drawString(x, yy - 8, cell)
            else:
                c.drawRightString(x + col_w[j] - 8, yy - 8, cell)
            x += col_w[j]
    y = y - table_h - 14
    y = draw_paragraph(
        c,
        "Hardware is $8,000 a booth. The owners fund the 10-booth pilot, $80,000, and it is not a note. The notes are $1,648,000: 186 booths at $8,000 ($1,488,000) plus $160,000 of travel. Each note runs 9 billing months, counted inclusively, so the month-3 draw pays off in month 11 and the month-24 draw pays off in month 32. Interest at 14% is $173,040 over 9 months, or $115,360 over 6. Months 3 to 6 are $176,000 of principal and $18,480 of 9-month interest. If the pilot had been borrowed too, the notes would have been $1,728,000. The company pays every borrowed dollar. Commission is not used. At a $5,000 average, exit-year EBITDA is "
        + money(YEAR["ebitda"])
        + " and my fully vested 20% at 4x is "
        + money(YEAR["dreamstate"])
        + ". "
        + PRETAX,
        32, y, width - 64, size=8, leading=10.4, color=MUTED,
    )
    if y < 108:
        raise SystemExit(f"one-pager overflow, y={y}")

    bar_top = 78
    c.setFillColor(INK)
    c.rect(0, 18, width, bar_top - 18, fill=1, stroke=0)
    c.setFillColor(ACCENT)
    c.rect(0, bar_top, width, 3, fill=1, stroke=0)
    metrics = [
        ("I keep, 36 months", money(total(EVAL["months"], "dreamstateCash"))),
        ("Company keeps", money(total(EVAL["months"], "companyCash"))),
        ("Exit EBITDA", money(YEAR["ebitda"])),
        ("My 20% at 4x", money(YEAR["dreamstate"])),
    ]
    slot = width / 4
    for i, (label, value) in enumerate(metrics):
        x = 28 + i * slot
        c.setFillColor(Color(0.75, 0.7, 0.66))
        c.setFont("DejaVu", 7)
        c.drawString(x, 58, label.upper())
        c.setFillColor(white)
        c.setFont("SerifBold", 11)
        c.drawString(x, 38, value)
    c.setFillColor(Color(0.75, 0.7, 0.66))
    c.setFont("DejaVu", 7)
    c.drawString(28, 24, "Planning model. Not an appraisal. Not a loan quote.")
    c.showPage()
    c.save()


def proposal(path: Path):
    document = doc_template(path, letter, "Planning model. Not an appraisal. Not legal advice.")
    story = [P("Proposal", "kicker"), P("Memory Lane, built to a sale.", "title")]
    story.append(P(
        "Prepared for Phil Tchahey, for Memory Lane, by Dreamstate Ventures Inc. December 2026. Confidential. "
        "The year-3 figures are a planning model. They are not an appraisal, not a loan quote, and not legal advice. "
        + PRETAX
    ))
    section(story, "1. The offer")
    story.append(P(
        "Memory Lane already has the booth. A person walks up, taps to pay, and leaves with four vintage-style photos in about forty seconds, at $10 a session. "
        "I come in as Creative Strategist Officer. I will bring the booth count up to 200, and I have the right to install 200 booths. "
        "The 4 already on the ground are not part of those 200 and do not reduce that right. The company cannot reassign it. "
        "Other partners' placements are additional. They do not replace the 200. This plan places the 196 new machines that take the count from 4 to 200."
    ))
    story.append(P(
        "The 20% is not granted at signing. 5% vests at 30 new booths, the month-6 gate: the 10-booth Miami pilot plus the other 20 in months 1 through 6. "
        "Another 7.5% vests at 100 total booths, which is 12.5% vested. The last 7.5% vests at 200 total booths, the full 20%. "
        "Once a milestone is hit, that tranche is locked. It is not forfeited, and there is no clawback. "
        "A sale or an early exit accelerates any unvested remainder in full. "
        "The 20% is equity in the whole company, including the 4 booths already on the ground. Paying the notes does not vest a tranche and does not unwind one that has vested."
    ))
    section(story, "2. Wave 1, inside the same six months")
    story.append(P(
        "Months 1 and 2 are the 10-booth Miami pilot, placed within 45 to 60 days. Memory Lane's owners fund those booths, $80,000, and that money is not a loan. "
        "Each pilot booth has a $4,000 a month minimum average gross target, and that window holds only if Memory Lane supplies the 10 booths. I can move an underperforming booth to a stronger site you have approved. "
        "Months 3 through 6 place the next 20 booths, so 30 new and 34 total are in by month 6. Months 7 through 24 place the final 166, reaching 196 new and 200 total. Every placement depends on the booths being supplied in time. "
        "A site you decline in writing is not a missed placement. Once the Miami pilot proves out, the agreement continues through the remaining 20 booths and the rollout to 200."
    ))
    story.append(P(
        "The travel stipend is $0 a month in the pilot. It is $4,000 a month in months 3 through 6 ($16,000) and $8,000 a month in months 7 through 24 ($144,000). "
        "The 36-month reserve is $160,000. The company pays 100% of it. It is never taken from commission. "
        "It is drawn inside the monthly notes starting in month 3, and it is paid to Dreamstate Ventures Inc. on the 1st of each of those months, or with that month's draw."
    ))
    section(story, "3. Commission, the fee, and the four booths")
    story.append(P(
        "Commission is monthly, on each new machine's net: the company's 80% of what that machine collected, minus that machine's maintenance, plus any carry. "
        "Gross under $6,000 pays 15% on up to $4,000 of net, and the rest carries. From $6,000 until $12,000 the month is 20% on the whole net. "
        "At $12,000 or more it is 30% on the whole net. Once the year's gross reaches $72,000, later months hold 20% unless that month is itself at 30%. "
        "I invoice within 15 days. The company pays the notes, so commission is not reduced by principal or interest."
    ))
    story.append(P(
        "From month 6 I am paid $12,500 a month on top of commission. Once company cash, before the fee, has stayed above $200,000 for three months, the fee steps to $18,000 and stays there. "
        f"At the $5,000 plan the step lands in month {EVAL['feeStepMonth']}. At $4,000 it lands in month {LOW['feeStepMonth']}. "
        "The fee does not buy equity, and it is not a loan payment."
    ))
    story.append(P(
        "The 4 booths already on the ground are outside this agreement. I did not place them, so the commission on them stays with you. "
        "They remain in the company, and the 20% covers the whole company, including those 4. "
        "They stay open to relocation if there is a better plan and they are underperforming or resources are lacking, as long as any cancellation stays within the venue contract's bounds."
    ))
    section(story, "4. The notes")
    story.append(P(
        "Hardware is $8,000 a booth. The owners fund the 10-booth pilot, $80,000. It is not a note. "
        "Months 3 through 6 borrow the next 20 machines, $160,000, plus $16,000 of stipend, $176,000 on the notes. "
        "Nine-month interest on that wave, at 14%, is $18,480. The notes in all are $1,648,000: 186 booths at $8,000 ($1,488,000) plus $160,000 of stipend. "
        "Interest on that principal is $173,040 over 9 billing months, or $115,360 over 6. "
        "Each note runs for 9 billing months, counted inclusively, so the month-3 draw pays off in month 11 and the month-24 draw pays off in month 32. A 6-month payoff would retire that month-3 draw in month 8. "
        "If the pilot had been borrowed with the rest, the notes would have been $1,728,000. "
        "14% is a planning rate, not a quote. The lender does not take equity. The company pays the principal and the interest. The balance at the sale is $0."
    ))
    usable = 7.14 * inch
    story.append(table([
        ["", "Machines", "Stipend", "Principal", "Interest, 9 mo."],
        ["Miami pilot, owner-funded", "$80,000", "$0", "$0", "$0"],
        ["Months 3 to 6, on the notes", "$160,000", "$16,000", "$176,000", "$18,480"],
        ["All notes, 186 booths", "$1,488,000", "$160,000", "$1,648,000", "$173,040"],
    ], [usable * x for x in (0.28, 0.18, 0.16, 0.18, 0.20)]))
    story.append(Spacer(1, 6))
    section(story, "5. Thirty-six months at $5,000")
    story.append(P(
        f"Commission is {money(total(EVAL['months'], 'commission'))}. The fee is {money(total(EVAL['months'], 'managementFee'))}. "
        f"The stipend is {money(total(EVAL['months'], 'travel'))}. I keep {money(total(EVAL['months'], 'dreamstateCash'))}, which is those three added up. "
        f"The company keeps {money(total(EVAL['months'], 'companyCash'))}. Together, {money(total(EVAL['months'], 'combinedCash'))}. "
        f"EBITDA across the hold is {money(total(EVAL['months'], 'ebitda'))}. Install and the loan are cash. They are not deducted from EBITDA. "
        "No month at the $4,000 low end goes negative for either side."
    ))
    story.append(P(PRETAX, "fine"))
    section(story, "6. The sale")
    story.append(P(
        f"At $5,000 gross a booth, 200 booths, exit-year EBITDA is {money(YEAR['ebitda'])}. "
        f"At 4x, enterprise value is {money(YEAR['enterpriseValue'])}. My fully vested 20% is {money(YEAR['dreamstate'])}. "
        f"Holders keep {money(YEAR['memoryLane'])}. The 3x figure is {money(DATA['band'][0]['ev'])}. The 5x figure is {money(DATA['band'][2]['ev'])}. "
        f"Book value of the machines is {money(YEAR['bookValue'])}. It is not added to enterprise value. "
        "If the company sells before 200 booths, unvested equity accelerates at closing. These figures are a planning model, not an appraisal."
    ))
    section(story, "7. What I am asking")
    story.append(bullets([
        "Sign the master agreement and the four exhibits before any room is named.",
        "Supply the Miami pilot booths in the first 45 to 60 days, and approve submitted sites promptly. A written decline is not a missed placement.",
        "Let the agreement continue, once the pilot proves out, through the other 20 booths of Wave 1 and the rollout to 200.",
        "Pay the notes, the management fee, and the travel stipend. Do not take any of them from commission, and do not sell equity to fund the booths.",
        "Keep the 15, 20, and 30 commission schedule, and the vesting schedule, as written.",
    ]))
    document.build(story)


def month_table(months, widths):
    rows = [["Mo", "New", "Earn", "Gross", "Commission", "Fee", "Stipend", "EBITDA", "Principal", "Interest", "Company", "I keep"]]
    for m in months:
        rows.append([
            str(m["month"]), str(m["placed"]), str(m["earning"]),
            money(m["gross"]), money(m["commission"]), money(m["managementFee"]), money(m["travel"]),
            money(m["ebitda"]), money(m["principalDue"]), money(m["interest"]),
            money(m["companyCash"]), money(m["dreamstateCash"]),
        ])
    rows.append([
        "36", str(sum(m["placed"] for m in months)), "200",
        money(total(months, "gross")), money(total(months, "commission")), money(total(months, "managementFee")),
        money(total(months, "travel")), money(total(months, "ebitda")), money(total(months, "principalDue")),
        money(total(months, "interest")), money(total(months, "companyCash")), money(total(months, "dreamstateCash")),
    ])
    return table(rows, widths, pad=1.15, compact=True)


def projections(path: Path):
    document = doc_template(
        path, landscape(letter), "Projection sheets. Planning model. Pre-tax.",
        margins=(0.5 * inch, 0.5 * inch, 0.62 * inch, 0.46 * inch),
    )
    story = [P("Projections", "kicker"), P("The same engine as the site.", "title")]
    story.append(P(PRETAX))
    story.append(P(
        "Direct rooms. Commission is on the 196 machines this plan places. The 4 already on the ground are in the gross and out of the commission. "
        f"The fee steps to $18,000 in month {EVAL['feeStepMonth']} at $5,000 gross, and in month {LOW['feeStepMonth']} at $4,000. "
        "I keep is commission, the fee, and the travel stipend. The company repays the stipend inside the balloon. "
        "Each note runs 9 billing months, counted inclusively. The month-3 draw pays off in month 11, and the month-24 draw pays off in month 32. The pilot is not a note."
    ))
    wide = 10.0 * inch
    section(story, "Exit year at $5,000")
    story.append(table([
        ["Factor", "EBITDA", "Enterprise value", "Fully vested 20%", "Holders"],
        ["3x", money(DATA["band"][0]["ebitda"]), money(DATA["band"][0]["ev"]), money(DATA["band"][0]["dreamstate"]), money(DATA["band"][0]["memoryLane"])],
        ["4x, headline", money(DATA["band"][1]["ebitda"]), money(DATA["band"][1]["ev"]), money(DATA["band"][1]["dreamstate"]), money(DATA["band"][1]["memoryLane"])],
        ["5x", money(DATA["band"][2]["ebitda"]), money(DATA["band"][2]["ev"]), money(DATA["band"][2]["dreamstate"]), money(DATA["band"][2]["memoryLane"])],
    ], [wide * x for x in (0.18, 0.18, 0.22, 0.22, 0.20)]))
    story.append(Spacer(1, 8))
    section(story, "Phases at $5,000 gross")
    phase_rows = [["Phase", "Months", "Placed", "Gross", "EBITDA", "Principal", "Interest", "Company keeps", "I keep"]]
    for phase in EVAL["phases"]:
        phase_rows.append([
            phase["label"], f"{phase['from']} to {phase['to']}", str(phase["placed"]),
            money(phase["gross"]), money(phase["ebitda"]), money(phase["principal"]), money(phase["interest"]),
            money(phase["companyCash"]), money(phase["dreamstateCash"]),
        ])
    story.append(table(phase_rows, [wide * x for x in (0.12, 0.1, 0.08, 0.12, 0.12, 0.12, 0.1, 0.13, 0.11)]))
    story.append(PageBreak())
    story.append(P("$5,000 gross a booth, month by month. Company keeps and I keep add up. " + PRETAX, "fine"))
    col = [0.42, 0.42, 0.48, 0.95, 0.9, 0.72, 0.72, 0.95, 0.85, 0.75, 1.05, 0.85]
    scale = wide / sum(col)
    widths = [n * scale for n in col]
    story.append(month_table(EVAL["months"], widths))
    story.append(PageBreak())
    story.append(P(
        "$4,000 gross a booth, the low-end cash view. Every month is 15%. "
        f"The fee steps to $18,000 in month {LOW['feeStepMonth']}. No month goes negative. This does not replace the $5,000 evaluation. "
        + PRETAX,
        "fine",
    ))
    story.append(month_table(LOW["months"], widths))
    document.build(story)


def milestones(path: Path):
    document = doc_template(path, letter, "Milestones. Planning document.")
    story = [P("Milestones", "kicker"), P("What I can be held to.", "title")]
    story.append(P(
        "A site Memory Lane declines in writing is not a missed placement. I do not install on a site that has not been approved. "
        "The pilot window and the month-6 total both depend on the booths arriving and the sites being approved promptly."
    ))
    section(story, "1. The role")
    story.append(P(
        "I come in as Creative Strategist Officer. I will bring the booth count up to 200. I have the right to install 200 booths. "
        "The 4 already on the ground are not part of those 200. This plan places 196 new machines. "
        "Commission on the 4 stays with you. The 20% covers the whole company, including those 4. They stay open to relocation if there is a better plan and they are underperforming or resources are lacking, as long as any cancellation stays within the venue contract's bounds."
    ))
    section(story, "2. The calendar")
    story.append(bullets([
        "Before month 1: both sides sign. No venue, broker, or crew lead is named before that.",
        "Months 1 and 2: 10 booths in Miami, owner-funded, within 45 to 60 days. $4,000 a month minimum average gross target per booth, if those 10 booths are supplied. Travel stipend $0.",
        "Month 6: 30 new booths in, or declined in writing. The management fee of $12,500 a month has started. The first 5% vests and locks.",
        "Months 7 to 24: the other 166 booths, up to 11 cities. Stipend $8,000 a month. 7.5% more vests at 100 total booths. The last 7.5% vests at 200.",
        "Month 36: the company is sold. The notes are already paid. A sale or an early exit accelerates any unvested remainder in full.",
    ]))
    section(story, "3. The stipend and the notes")
    story.append(P(
        "The stipend is its own disbursement, paid to Dreamstate Ventures Inc. on the 1st, or with that month's draw. "
        "$0 in months 1 and 2. $4,000 a month in months 3 through 6. $8,000 a month in months 7 through 24. $0 after that. "
        "Each note runs 9 billing months, counted inclusively. The company pays principal and interest. Commission is not used."
    ))
    section(story, "4. Equity")
    story.append(P(
        "5% at 30 new booths. 12.5% at 100 total booths. 20% at 200 total booths. "
        "A tranche that has vested is locked. There is no clawback. A sale or an early exit accelerates any unvested remainder in full. "
        "The stake is not sold to fund booths."
    ))
    story.append(table([
        ["Window", "New booths", "Stipend", "What vests"],
        ["Months 1 to 2, Miami", "10", "$0", "Pilot. Nothing vests yet."],
        ["Months 3 to 6", "20 more", "$16,000", "5% at 30 new booths"],
        ["Months 7 to 24", "166 more", "$144,000", "12.5%, then the full 20%"],
        ["Month 36, or an earlier exit", "200 total", "$0", "Full 20%, or acceleration"],
    ], [1.7 * inch, 1.15 * inch, 1.05 * inch, 2.2 * inch]))
    story.append(Spacer(1, 18))
    story.append(P("Acknowledged", "h2"))
    story.append(P("Dreamstate Ventures Inc. ___________________________  Date ______________"))
    story.append(P("Phil Tchahey, for Memory Lane _____________________  Date ______________"))
    document.build(story)


def agreement(path: Path):
    document = doc_template(path, letter, "Agreement for signature. December 2026.")
    story = [P("Agreement", "kicker"), P("Master agreement.", "title")]
    story.append(P(
        "Dreamstate Ventures Inc. and Phil Tchahey, for Memory Lane. One agreement for the Miami pilot, the rest of Wave 1, and the rollout to 200. "
        "Exhibits A, B, C, and D are part of this agreement. A marked change initialed by both sides controls over a printed line."
    ))
    articles = [
        ("1. Parties",
         "Dreamstate Ventures Inc. (\"Dreamstate\") and Phil Tchahey, for Memory Lane (\"Memory Lane\"). "
         "Legal name of the Memory Lane company: ________________________________. State of formation: ________________. "
         "Notice addresses are inserted before signing."),
        ("2. Scope and independent contractor",
         "Dreamstate comes in as Creative Strategist Officer to place and operate Memory Lane photo booths and to help take the company to a sale at the end of year 3. "
         "Dreamstate is an independent contractor, not an employee. Dreamstate will bring the booth count up to 200 and has the right to install 200 booths. "
         "The 4 booths already on the ground are not part of those 200 and do not reduce that right. Memory Lane will not reassign the right. "
         "Other partners may place booths of their own. Those placements do not replace the 200. This plan places the 196 new machines that take the count from 4 to 200."),
        ("3. Booth supply and site approval",
         "Wave 1 is months 1 through 6 and 30 new booths. Months 1 and 2, the first 45 to 60 days, are the 10-booth Miami pilot, funded by Memory Lane's owners. "
         "Each pilot booth is placed at a $4,000 a month minimum average gross target. Dreamstate may move an underperforming booth to a stronger site Memory Lane has approved. "
         "Months 3 through 6 place the other 20 booths. Both the pilot window and the month-6 total depend on Memory Lane supplying the booths on time and approving submitted sites promptly. "
         "A site declined in writing is not a missed placement. Dreamstate does not install on a site Memory Lane has not approved in writing. "
         "Once the Miami pilot proves out, this agreement continues through the remaining 20 booths of Wave 1 and the rollout to 200."),
        ("4. Commission",
         "Monthly gross sets the rate. The rate is paid on machine net: the company's 80% of what that machine collected, minus that machine's maintenance, plus any carry. "
         "Gross under $6,000 pays 15% on up to $4,000 of net, and the rest carries. Gross from $6,000 until $12,000 pays 20% on the whole net. "
         "Gross of $12,000 or more pays 30% on the whole net. Once the year's gross reaches $72,000, later months hold 20% unless that month is itself at 30%. "
         "Commission is invoiced within 15 days. It is not a share of the loan, and the notes are not taken from it. The 4 booths already on the ground are not commissioned."),
        ("5. Management fee",
         "From month 6, Memory Lane pays Dreamstate $12,500 a month on top of commission. "
         "Once company cash, before the fee, has stayed above $200,000 for 3 consecutive months, the fee steps to $18,000 a month and does not step back. "
         "The fee is on the commission invoice. It does not come out of commission, it does not buy equity, and it is not a loan payment."),
        ("6. Travel stipend",
         "The travel stipend is its own disbursement. It is not commission and it is not the management fee. "
         "It is $0 a month in months 1 and 2, while the 10-booth Miami pilot is placed. "
         "It is $4,000 a month in months 3 through 6 ($16,000) and $8,000 a month in months 7 through 24 ($144,000). Months 25 through 36 are $0. "
         "The reserve is $160,000. The company pays 100% of it. It is never taken from commission. "
         "It is drawn inside the monthly notes starting in month 3, and it is paid to Dreamstate Ventures Inc. on the 1st of each of those months, or with that month's draw."),
        ("7. Milestone-vested equity",
         "The 20% is not granted at signing. 5% vests at 30 new booths. Another 7.5% vests at 100 total booths, which is 12.5% vested. "
         "The last 7.5% vests at 200 total booths, the full 20%. Once a milestone is hit, that tranche is locked. It is not forfeited, and there is no clawback. "
         "A sale or an early exit accelerates any unvested remainder in full. "
         "The 20% is equity in the whole company, including the 4 booths already on the ground. Paying the notes does not vest a tranche and does not unwind one that has vested. "
         "Commission during the hold is separate from the equity."),
        ("8. The four booths already on the ground",
         "The 4 booths already on the ground are outside this agreement. Dreamstate did not place them, so the commission on them stays with Phil Tchahey. "
         "They remain in the company, and the 20% covers the whole company, including those 4. "
         "They stay open to relocation if there is a better plan and they are underperforming or resources are lacking, as long as any cancellation stays within the venue contract's bounds."),
        ("9. Outside brokers",
         "A room an outside broker opens splits 75% to the company, 17% to the venue, and 8% to that broker. The 8% comes off gross as the booth collects. "
         "Commission is still paid on the company's net, and monthly gross still sets the rate. The broker is not also paid from Dreamstate's commission. "
         "Nothing is paid for recruiting another broker. Direct rooms stay 80% company and 20% venue."),
        ("10. Events, and work that is not the booth",
         "A temporary photobooth install is priced per show. Profit after labor, the truck, prints, and card fees splits 50% to Dreamstate and 50% to the company. "
         "Guest payments still pay the venue 20%. A show with no surplus pays no event share, and the loss stays with the company. "
         "Income in the same contract that is not the booth belongs to Dreamstate alone. Dreamstate may do real estate development and event production on its own account, including for clients of the company. "
         "That work is not a placement and it is not commissioned. Using the Memory Lane name on it takes a separate written yes."),
        ("11. Twelve-month non-circumvention",
         "No venue, broker, or crew lead is introduced before both sides sign. After signing, a Memory Lane photobooth booking made with someone Dreamstate introduced, within 12 months of the introduction, is still commissioned, including a booking made without Dreamstate in the room. A conversation is not an introduction."),
        ("12. Financing notes",
         "After the owner-funded Miami pilot, the remaining new booths are financed with hard money at 14% a year, interest-only. 14% is a planning rate, not a quote. The lender does not take equity. "
         "Each note runs for 9 billing months, counted inclusively, so the month-3 draw pays off in month 11 and the month-24 draw pays off in month 32. A 6-month payoff would retire that month-3 draw in month 8. "
         "The owners fund the 10-booth pilot, $80,000. It is not a note. Machine cost on the notes is $1,488,000, which is 186 booths at $8,000. The travel stipend in the notes is $160,000. Total principal is $1,648,000. "
         "Interest at the 9-month end is $173,040. Interest at the 6-month end is $115,360. "
         "The months 3 through 6 notes are $176,000: $160,000 of machines and $16,000 of stipend. Nine-month interest on that wave is $18,480. "
         "If the pilot had been borrowed with the rest, the notes would have been $1,728,000. "
         "The company pays the principal and the interest. Commission is not used. The notes are retired before a sale at month 36. " + PRETAX),
        ("13. Confidentiality",
         "Each party keeps the other's non-public business, site list, and booth results confidential and uses them only to perform this agreement. "
         "A party may share them with counsel, accountants, and a prospective buyer or lender who agrees to keep them confidential, and when the law requires it. "
         "The duty lasts through the sale and for two years after, unless a figure has already become public without a breach."),
        ("14. Termination and cure",
         "Either party may end this agreement for a material breach that is not cured within 30 days after written notice that describes the breach. "
         "A site declined in writing is not a breach. A vested equity tranche is not forfeited on termination, and there is no clawback. "
         "A sale or an early exit accelerates any unvested remainder in full. "
         "Amounts already earned, including commission, the fee, and a stipend already due, stay payable."),
        ("15. Governing law",
         "New York law governs this agreement, without its conflict-of-law rules. The parties may strike New York and write another state here before signing: ________________. "
         "Venue for a dispute: state or federal courts located in New York County, unless the parties write a different venue: ________________."),
    ]
    for title, body in articles:
        story.append(P(title, "h2"))
        story.append(P(body))
    story.append(P("16. Signatures", "h2"))
    story.append(KeepTogether([
        P("By signing, each party agrees to this master agreement and to Exhibits A, B, C, and D. An unfilled blank in Article 1 or Article 15 is written in or struck before the signature."),
        Spacer(1, 10),
        P("Dreamstate Ventures Inc."),
        P("By: ________________________________"),
        P("Name, title, date: ___________________"),
        Spacer(1, 8),
        P("Memory Lane"),
        P("By: Phil Tchahey ____________________"),
        P("Title, date: _________________________"),
    ]))

    story.append(PageBreak())
    story.append(P("Exhibit A", "kicker"))
    story.append(P("Miami pilot. First 10 new booths.", "title"))
    story.append(P(
        "Days 1 to 60, months 1 and 2. Ten booths in Miami, placed within 45 to 60 days. Each booth is placed at a $4,000 a month minimum average gross target. "
        "That target, and the 45 to 60 day window, depend on Memory Lane supplying the 10 booths on time and approving submitted sites promptly. "
        "A written decline is not a missed placement. Dreamstate may relocate an underperforming pilot booth to a stronger approved venue. "
        "Memory Lane's owners fund the $80,000 personally. This exhibit is not a note, and it draws no interest."
    ))
    story.append(table([
        ["Item", "Figure"],
        ["Booths", "10, in Miami"],
        ["Minimum average gross target", "$4,000 a month per booth"],
        ["Travel stipend", "$0"],
        ["Machine cost, owner-funded", "$80,000  ($8,000 a booth)"],
        ["On the notes", "$0"],
        ["Interest", "$0"],
    ], [3.4 * inch, 3.4 * inch]))
    story.append(Spacer(1, 10))
    story.append(P(
        "The $4,000 figure is a target, not a cap, and not a guarantee. A stronger month still pays the commission schedule in Exhibit D. "
        "The 4 booths already on the ground are not pilot placements, and they are not commissioned. "
        "If a submitted site is declined in writing, that booth is not a miss, and the 45 to 60 day clock is measured on the booths Memory Lane can supply and the sites it approves. "
        "When the pilot proves out, Exhibit B starts without a new agreement.",
        "fine",
    ))

    story.append(PageBreak())
    story.append(P("Exhibit B", "kicker"))
    story.append(P("Wave 1 completion. Next 20 new booths.", "title"))
    story.append(P(
        "Months 3 through 6. The remaining 20 booths are placed by month 6, reaching 30 new booths and 34 total, if Memory Lane supplies the booths and approves sites promptly. "
        "The travel stipend starts in month 3 at $4,000 a month, $16,000 in this window. The management fee of $12,500 a month starts in month 6. "
        "Reaching 30 new booths vests the first 5%, and that tranche locks."
    ))
    story.append(table([
        ["Item", "Figure"],
        ["New booths by month 6", "30 new, 34 total"],
        ["Travel stipend", "$4,000 a month, $16,000"],
        ["Management fee", "$12,500 a month from month 6"],
        ["Equity", "5% vests and locks"],
        ["Notes in this window", "$176,000"],
        ["Of which machines", "$160,000"],
        ["Of which stipend", "$16,000"],
        ["Interest, 9 billing months", "$18,480"],
    ], [3.4 * inch, 3.4 * inch]))
    story.append(Spacer(1, 8))
    story.append(P("Draws in months 3 to 6", "h2"))
    story.append(P(
        "Each of these months places 5 booths and draws $4,000 of stipend. Principal is $44,000 a month. The payoff month is the ninth billing month of that note."
    ))
    story.append(table([
        ["Month", "New booths", "Stipend", "Principal", "Pays off"],
        ["3", "5", "$4,000", "$44,000", "Month 11"],
        ["4", "5", "$4,000", "$44,000", "Month 12"],
        ["5", "5", "$4,000", "$44,000", "Month 13"],
        ["6", "5", "$4,000", "$44,000", "Month 14"],
    ], [1.15 * inch, 1.2 * inch, 1.15 * inch, 1.3 * inch, 1.4 * inch]))
    story.append(Spacer(1, 10))
    story.append(P(
        "Month 6 is also the first month of the $12,500 management fee. Hitting 30 new booths in this window vests 5%. That tranche is locked. "
        "The pilot in Exhibit A is not a note. There is no pilot principal left to pay off. "
        "A written site decline is not a missed placement. If the booths are supplied and the sites are approved, the count is 30 new booths, 34 in the company, and Exhibit C continues.",
        "fine",
    ))

    story.append(PageBreak())
    story.append(P("Exhibit C", "kicker"))
    story.append(P("National scale-up. Final 166 new booths.", "title"))
    story.append(P(
        "Months 7 through 24. 166 booths across up to 11 cities, reaching 196 new booths and 200 total. "
        "The travel stipend is $8,000 a month, $144,000 in this window. "
        "The management fee steps to $18,000 a month after 3 consecutive months with more than $200,000 of company cash before the fee. "
        "Another 7.5% vests at 100 total booths (12.5% vested). The last 7.5% vests at 200 total booths (the full 20%). "
        "Each earned tranche locks. A sale or an early exit accelerates any unvested remainder in full."
    ))
    story.append(table([
        ["Item", "Figure"],
        ["New booths in this window", "166"],
        ["Count at the end", "196 new, 200 total"],
        ["Cities", "Up to 11"],
        ["Travel stipend", "$8,000 a month, $144,000"],
        ["Fee step", "$18,000 after 3 months above $200,000"],
        ["Equity at 100 total", "7.5% more, 12.5% vested"],
        ["Equity at 200 total", "7.5% more, full 20%"],
        ["Sale or early exit", "Unvested equity accelerates in full"],
    ], [3.4 * inch, 3.4 * inch]))
    story.append(Spacer(1, 8))
    story.append(P("How the 166 are placed", "h2"))
    story.append(P(
        "Months 7 through 10 place 10 booths a month. Months 11 through 24 place 9 a month. That is 40 plus 126, which is 166. "
        "Each month draws an $8,000 stipend on top of $8,000 a booth. A month that places 10 draws $88,000. A month that places 9 draws $80,000. "
        "The month-7 draw pays off in month 15. The month-24 draw pays off in month 32. Months 33 through 36 have no new booths and no stipend. "
        "At 100 total booths, 7.5% more vests and the earned total is 12.5%. At 200 total booths, the last 7.5% vests and the full 20% is locked. "
        "A sale or an early exit before that count accelerates whatever has not vested. Nothing already vested is given back."
    ))

    story.append(PageBreak())
    story.append(P("Exhibit D", "kicker"))
    story.append(P("Commission, unit cost, and the notes.", "title"))
    story.append(P(PRETAX, "fine"))
    story.append(P("Commission on machine net", "h2"))
    story.append(table([
        ["Monthly gross", "Rate"],
        ["Under $6,000", "15% on up to $4,000 of net. The rest carries."],
        ["$6,000 until $12,000", "20% of the whole net."],
        ["$12,000 or more", "30% of the whole net."],
    ], [2.6 * inch, 4.2 * inch]))
    story.append(Spacer(1, 6))
    story.append(P(
        "Machine net on a direct room is the company's 80% minus maintenance. Maintenance in this model is $0.20 a print, a 3% card fee, and $75 a month. Those are planning figures.",
        "fine",
    ))
    story.append(P("Financing schedule", "h2"))
    story.append(table([
        ["Item", "Amount"],
        ["Hardware, per booth", "$8,000"],
        ["Machines, 196 new booths", "$1,568,000"],
        ["Owner-funded pilot, not a note", "$80,000"],
        ["Machines on the notes, 186 booths", "$1,488,000"],
        ["Travel stipend on the notes", "$160,000"],
        ["Total principal", "$1,648,000"],
        ["Interest, 9 billing months at 14%", "$173,040"],
        ["Interest, 6 billing months at 14%", "$115,360"],
    ], [4.2 * inch, 2.6 * inch]))
    story.append(P(
        "Each note runs for 9 billing months, counted inclusively, so the month-3 draw pays off in month 11 and the month-24 draw pays off in month 32. A 6-month payoff would retire that month-3 draw in month 8. If the pilot had been borrowed with the rest, the notes would have been $1,728,000. The company pays every dollar of principal and interest. Commission is not used.",
        "fine",
    ))
    story.append(P("One new booth at the planning paces", "h2"))
    story.append(P(
        "These rows are one direct-room machine for one month, before city overhead, the management fee, and the stipend. "
        "The rate is set by that machine's own gross. At $4,000 and at $5,000 the rate stays 15%. At $8,000 it is 20% on the whole net. At $12,500 it is 30%."
    ))
    story.append(table([
        ["Monthly gross", "Rate on machine net"],
        ["$4,000, the pilot floor and the low-end view", "15%"],
        ["$5,000, the company evaluation", "15%"],
        ["$8,000", "20%"],
        ["$12,500", "30%"],
    ], [4.4 * inch, 2.4 * inch]))
    document.build(story)


def main():
    one_pager(OUT / "memory-lane-one-pager.pdf")
    proposal(OUT / "memory-lane-proposal.pdf")
    projections(OUT / "memory-lane-projections.pdf")
    milestones(OUT / "memory-lane-milestones.pdf")
    agreement(OUT / "memory-lane-agreement.pdf")
    from pypdf import PdfReader
    required = {
        "memory-lane-one-pager.pdf": ["Miami", "$8,000", "$1,648,000", "5%", "pre-tax", "$176,000", "not a note"],
        "memory-lane-proposal.pdf": ["Miami pilot", "$173,040", "month 11", "pre-tax", "no clawback", "$1,648,000"],
        "memory-lane-projections.pdf": ["pre-tax", "I keep", "month 11", "not a note"],
        "memory-lane-milestones.pdf": ["10 booths in Miami", "5%", "$8,000 a month", "minimum average gross target"],
        "memory-lane-agreement.pdf": ["Exhibit A", "Exhibit B", "Exhibit C", "Exhibit D", "New York", "$18,480", "75%", "not a note", "$1,648,000"],
    }
    for name, needles in required.items():
        reader = PdfReader(str(OUT / name))
        text = "\n".join(page.extract_text() or "" for page in reader.pages)
        flat = " ".join(text.split())
        if "\u2014" in text:
            raise SystemExit(f"em dash in {name}")
        for needle in needles:
            if needle not in flat:
                raise SystemExit(f"{name} missing {needle}")
        print(f"{name}: {len(reader.pages)} pages, { (OUT / name).stat().st_size } bytes")
    if len(PdfReader(str(OUT / "memory-lane-one-pager.pdf")).pages) != 1:
        raise SystemExit("one-pager is not one page")


if __name__ == "__main__":
    main()
