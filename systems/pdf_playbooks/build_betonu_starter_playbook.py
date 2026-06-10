import os
import sys
from pathlib import Path

try:
    import fitz
except ImportError:
    sys.path.insert(0, "/private/tmp/betonu_pdf_deps")
    import fitz


ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "output" / "pdf"
RENDER_DIR = OUT_DIR / "renders" / "betonu_recruiting_starter_playbook"
PDF_PATH = OUT_DIR / "betonu_recruiting_starter_playbook.pdf"

W, H = 595, 842
M = 40

COLORS = {
    "black": (0.035, 0.039, 0.043),
    "ink": (0.08, 0.09, 0.10),
    "muted": (0.35, 0.37, 0.38),
    "cream": (0.965, 0.952, 0.915),
    "paper": (0.985, 0.982, 0.965),
    "white": (1, 1, 1),
    "gold": (0.73, 0.56, 0.24),
    "gold_dark": (0.52, 0.38, 0.14),
    "green": (0.055, 0.23, 0.17),
    "green_2": (0.08, 0.34, 0.25),
    "green_light": (0.88, 0.94, 0.90),
    "line": (0.82, 0.80, 0.74),
    "soft": (0.94, 0.93, 0.89),
}


def rect(x, y, w, h):
    return fitz.Rect(x, y, x + w, y + h)


def add_text(page, text, x, y, w, h, size=10, color=None, font="helv", align=0, lineheight=None):
    color = color or COLORS["ink"]
    current = size
    for _ in range(8):
        remaining = page.insert_textbox(
            rect(x, y, w, h),
            text,
            fontsize=current,
            fontname=font,
            color=color,
            align=align,
            lineheight=lineheight,
        )
        if remaining >= 0:
            return remaining
        # Clear the failed render area with a transparent-over-safe fill is not
        # possible, so the first render must fit. PyMuPDF only paints when it fits.
        current -= 0.8
        if current < 6:
            break
    return page.insert_textbox(
        rect(x, y, w, h),
        text,
        fontsize=max(current, 6),
        fontname=font,
        color=color,
        align=align,
        lineheight=lineheight,
    )


def draw_round_rect(page, x, y, w, h, fill, stroke=None, radius=10, width=0.7):
    rel_radius = min(max(radius / max(min(w, h), 1), 0), 0.45)
    page.draw_rect(rect(x, y, w, h), color=stroke or fill, fill=fill, width=width, radius=rel_radius)


def draw_page_bg(page, dark=False):
    page.draw_rect(rect(0, 0, W, H), color=None, fill=COLORS["green" if dark else "paper"])
    if dark:
        for i in range(9):
            x = -120 + i * 92
            page.draw_line((x, 820), (x + 370, 80), color=(0.11, 0.34, 0.26), width=0.6)
        page.draw_circle((475, 155), 210, color=(0.12, 0.36, 0.26), width=0.7)
    else:
        page.draw_rect(rect(0, 0, W, 6), color=None, fill=COLORS["green"])
        for i in range(5):
            page.draw_line((0, 760 + i * 14), (595, 700 + i * 14), color=(0.93, 0.91, 0.86), width=0.5)


def footer(page, page_no, section=None):
    add_text(page, "BetOnU", M, 796, 100, 20, size=12, font="hebo", color=COLORS["green"])
    page.draw_circle((91, 804), 2.2, color=None, fill=COLORS["gold"])
    if section:
        draw_round_rect(page, W - M - 118, 28, 118, 22, COLORS["white"], COLORS["line"], radius=7)
        add_text(page, section, W - M - 110, 32, 102, 14, size=8.5, color=COLORS["ink"], align=1)
    add_text(page, f"{page_no:02d}", W - M - 26, 796, 26, 20, size=11, color=COLORS["ink"], align=2)


def header_badge(page, label, x=M, y=74):
    draw_round_rect(page, x, y, 118, 23, COLORS["green_2"], None, radius=6)
    add_text(page, label, x + 9, y + 5, 100, 12, size=8.5, color=COLORS["white"], font="hebo", align=1)


def title(page, kicker, main, sub=None, section=None):
    if kicker:
        header_badge(page, kicker)
    add_text(page, main, M, 112, 500, 70, size=27, color=COLORS["green"], font="hebo", lineheight=0.95)
    if sub:
        add_text(page, sub, M, 181, 500, 28, size=12, color=COLORS["green_2"], font="helv")
    if section:
        draw_round_rect(page, W - M - 118, 28, 118, 22, COLORS["white"], COLORS["line"], radius=7)
        add_text(page, section, W - M - 110, 32, 102, 14, size=8.5, color=COLORS["ink"], align=1)


def bullet_list(page, items, x, y, w, size=9.5, gap=23, color=None, check=True):
    color = color or COLORS["ink"]
    cy = y
    for item in items:
        if check:
            page.draw_circle((x + 5, cy + 6), 4, color=None, fill=COLORS["gold"])
            add_text(page, "✓", x + 1.5, cy + 1.7, 8, 8, size=7, color=COLORS["white"], font="hebo", align=1)
            tx = x + 16
        else:
            page.draw_circle((x + 4, cy + 6), 2.3, color=None, fill=COLORS["green_2"])
            tx = x + 13
        add_text(page, item, tx, cy, w - (tx - x), gap, size=size, color=color)
        cy += gap
    return cy


def card(page, x, y, w, h, title_text=None, body=None, fill=None, stroke=None):
    draw_round_rect(page, x, y, w, h, fill or COLORS["white"], stroke or COLORS["line"], radius=12)
    if title_text:
        add_text(page, title_text, x + 16, y + 14, w - 32, 24, size=13, color=COLORS["green"], font="hebo")
    if body:
        add_text(page, body, x + 16, y + 42, w - 32, h - 52, size=9.5, color=COLORS["ink"], lineheight=1.15)


def mini_stat(page, x, y, label, value):
    draw_round_rect(page, x, y, 150, 48, (0.12, 0.27, 0.21), None, radius=10)
    page.draw_circle((x + 20, y + 24), 10, color=COLORS["gold"], width=1.3)
    add_text(page, "✓", x + 15, y + 16, 10, 10, size=11, color=COLORS["gold"], font="hebo", align=1)
    add_text(page, value, x + 38, y + 10, 100, 12, size=8.5, color=COLORS["white"], font="hebo")
    add_text(page, label, x + 38, y + 25, 100, 12, size=7.4, color=(0.82, 0.86, 0.80))


def cover(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page, True)
    draw_round_rect(page, 206, 52, 184, 25, (0.10, 0.30, 0.22), None, radius=7)
    add_text(page, "Von BetOnU", 218, 58, 160, 12, size=9.5, color=COLORS["white"], font="hebo", align=1)
    add_text(page, "College Soccer", 54, 106, 487, 76, size=40, color=COLORS["white"], font="hebo", align=1)
    add_text(page, "Recruiting Starter Playbook", 44, 166, 507, 62, size=30, color=COLORS["cream"], font="tiit", align=1)
    add_text(page, "Der Step-by-Step Guide, um dein Profil aufzubauen, Coaches strukturiert zu kontaktieren und deinen Recruiting-Prozess selbst in die Hand zu nehmen.", 68, 246, 459, 58, size=12.5, color=COLORS["white"], align=1, lineheight=1.15)
    # Stylized profile card
    draw_round_rect(page, 178, 314, 240, 285, COLORS["paper"], None, radius=18)
    page.draw_rect(rect(200, 340, 196, 60), color=None, fill=COLORS["green"])
    add_text(page, "PLAYER PROFILE", 214, 354, 158, 18, size=15, color=COLORS["white"], font="hebo", align=1)
    page.draw_circle((226, 438), 36, color=None, fill=COLORS["gold"])
    page.draw_circle((226, 428), 13, color=COLORS["white"], width=2)
    page.draw_line((202, 470), (250, 470), color=COLORS["white"], width=5)
    add_text(page, "Name / Position / Grad Year", 280, 424, 105, 25, size=9.5, color=COLORS["ink"], font="hebo")
    bullet_list(page, ["Highlight Video", "Full Match", "Academic Info", "Coach Outreach"], 280, 467, 110, size=8.5, gap=22)
    page.draw_line((204, 536), (390, 536), color=COLORS["line"], width=0.8)
    add_text(page, "Take control of your recruiting.", 204, 554, 186, 20, size=12.5, color=COLORS["green"], font="hebo", align=1)
    mini_stat(page, 40, 690, "kein Agenturversprechen", "DIY System")
    mini_stat(page, 222, 690, "Profil + Video + Outreach", "Clear Process")
    mini_stat(page, 404, 690, "fuer internationale Spieler", "Built for You")
    add_text(page, "BetOnU", 214, 757, 150, 30, size=25, color=COLORS["white"], font="hebo", align=1)
    page.draw_circle((352, 771), 3, color=None, fill=COLORS["gold"])


def page_intro(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Bevor wir starten", "Ein ehrliches Wort:", section="Vorwort")
    card(page, 42, 232, 235, 360, "Du willst in die USA.", "Vielleicht hast du Talent. Vielleicht hast du gute Noten. Vielleicht hast du schon Highlights gesammelt.\n\nAber du merkst auch: Talent allein reicht nicht.\n\nCoaches koennen dich nur bewerten, wenn sie dich sehen. Sie koennen dir nur antworten, wenn deine Materialien klar sind. Und sie koennen dich nur ernst nehmen, wenn du professionell kommunizierst.", fill=COLORS["white"])
    card(page, 318, 232, 235, 360, "Das ist kein Shortcut.", "BetOnU ist keine Agentur und kein Versprechen auf Scholarships, Admissions oder Coach-Antworten.\n\nDieses Playbook zeigt dir, wie du den Prozess selbst strukturierst: Profil, Video, Target Schools, Coach Outreach, Follow-ups und Tracking.\n\nDu musst die Arbeit machen. Dieses System hilft dir, sie sauber zu machen.", fill=COLORS["green_light"])
    draw_round_rect(page, 74, 638, 447, 72, COLORS["green"], None, radius=12)
    add_text(page, "Der Grundsatz", 98, 654, 130, 16, size=10, color=COLORS["gold"], font="hebo")
    add_text(page, "Coaches koennen Spieler nicht rekrutieren, die sie nie sehen.", 98, 674, 400, 22, size=15, color=COLORS["white"], font="hebo", align=1)
    footer(page, 2, "Vorwort")


def page_reality(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Teil 01", "Die Recruiting-Realitaet", "Was Coaches wirklich bewerten", section="Reality")
    left = ["sportliches Niveau", "Position und Roster Need", "akademische Passung", "Highlight Video + Full Match", "Kommunikation", "Timing", "finanzielle Machbarkeit", "Verlaesslichkeit"]
    card(page, 36, 226, 245, 360, "Was Coaches sehen wollen", None)
    bullet_list(page, left, 58, 275, 195, size=9.5, gap=30)
    card(page, 315, 226, 244, 360, "Was viele Spieler falsch verstehen", None, fill=COLORS["soft"])
    bullets = ["Eine E-Mail ist kein Recruiting.", "D1 ist nicht der einzige Weg.", "Ein grosses Scholarship ist nicht automatisch ein gutes Angebot.", "Eine Agentur ersetzt nicht deine Vorbereitung.", "Ein Coach Reply ist ein Startpunkt, keine Zusage."]
    bullet_list(page, bullets, 337, 275, 190, size=9.3, gap=43, check=False)
    draw_round_rect(page, 58, 628, 480, 72, COLORS["green"], None, radius=12)
    add_text(page, "Recruiting ist kein Gluecksspiel. Es fuehlt sich nur so an, wenn du ohne System startest.", 82, 650, 432, 32, size=15, color=COLORS["white"], font="hebo", align=1)
    footer(page, 3, "Reality")


def page_shift(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, None, "Der Ownership Shift", "Von passivem Hoffen zu strukturierter Aktion", section="Mindset")
    card(page, 35, 190, 248, 310, "Passives Denken", None, fill=(0.965, 0.965, 0.955))
    for i, q in enumerate(["Ich hoffe, ein Coach findet mich.", "Ich warte, bis mein Video perfekt ist.", "Ich schreibe ein paar Schulen.", "Wenn niemand antwortet, bin ich nicht gut genug."]):
        draw_round_rect(page, 65, 245 + i * 54, 188, 30, COLORS["white"], COLORS["line"], radius=7)
        add_text(page, q, 76, 253 + i * 54, 166, 12, size=8.6, color=COLORS["muted"], align=1)
    card(page, 312, 190, 248, 310, "Recruiting-Denken", None, fill=COLORS["green_light"])
    for i, q in enumerate(["Ich baue ein klares Profil.", "Ich zeige meine besten Szenen schnell.", "Ich kontaktiere passende Schulen.", "Ich tracke Daten statt Gefuehle."]):
        draw_round_rect(page, 342, 245 + i * 54, 188, 30, COLORS["green"], None, radius=7)
        add_text(page, q, 353, 253 + i * 54, 166, 12, size=8.6, color=COLORS["white"], align=1)
    page.draw_rect(rect(0, 560, W, 190), color=None, fill=COLORS["green"])
    add_text(page, "Der fundamentale Unterschied", 58, 596, 220, 20, size=15, color=COLORS["gold"], font="tiit")
    add_text(page, "Im Recruiting wirst du nicht fuer Hoffnung belohnt. Du wirst sichtbar, wenn deine Materialien klar sind, deine Zielschulen passen und du konsequent followst.", 58, 625, 480, 56, size=14, color=COLORS["white"], align=1, lineheight=1.15)
    footer(page, 4, "Mindset")


def page_roadmap(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Teil 02", "Die 5-Phasen-Roadmap", "Der Prozess von Chaos zu Klarheit", section="Roadmap")
    phases = [
        ("01", "Foundation", "Daten sammeln, Ziele klaeren, E-Mail und Tracker vorbereiten."),
        ("02", "Profile + Video", "Profil bauen, Highlight Video schneiden, Full Match Link bereithalten."),
        ("03", "Target Schools", "Realistische Programme nach Niveau, Academics, Kosten und Need bewerten."),
        ("04", "Outreach + Follow-up", "Coaches personalisiert kontaktieren und sauber nachfassen."),
        ("05", "Calls + Fit", "Gespraeche fuehren, Fragen stellen und Optionen sachlich vergleichen."),
    ]
    y = 200
    for num, head, body in phases:
        page.draw_circle((74, y + 24), 22, color=None, fill=COLORS["green"])
        add_text(page, num, 62, y + 16, 24, 12, size=13, color=COLORS["white"], font="hebo", align=1)
        if num != "05":
            page.draw_line((74, y + 48), (74, y + 86), color=COLORS["gold"], width=2)
        card(page, 118, y, 412, 74, head, body, fill=COLORS["white"])
        y += 98
    footer(page, 5, "Roadmap")


def page_profile(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 01", "Dein Recruiting-Profil", "Deine zentrale Identitaet fuer Coaches", section="Profile")
    add_text(page, "Dein Spielerprofil muss in wenigen Sekunden zeigen, wer du bist, auf welchem Niveau du spielst, wann du verfuegbar bist und wo der Coach dein Video findet.", M, 210, 505, 44, size=12, color=COLORS["ink"], lineheight=1.15)
    groups = [
        ("Personal", ["Name", "Land / Stadt", "Geburtsdatum", "Kontakt"]),
        ("Soccer", ["Position", "Groesse / Gewicht", "Verein / Liga", "starker Fuss"]),
        ("Academics", ["Graduation Year", "Notenstatus", "TOEFL / SAT", "Preferred Major"]),
        ("Media", ["Highlight Video", "Full Match", "CV / Profile", "Transfermarkt"]),
    ]
    x_positions = [36, 314, 36, 314]
    y_positions = [285, 285, 510, 510]
    for (head, items), x, y in zip(groups, x_positions, y_positions):
        card(page, x, y, 245, 170, head, None, fill=COLORS["white"])
        bullet_list(page, items, x + 22, y + 58, 195, size=9.5, gap=25)
    footer(page, 6, "Profile")


def page_video(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 02", "Highlight Video", "Kein Hype. Ein Bewertungstool.", section="Video")
    card(page, 37, 215, 248, 405, "Coach-Standard", None)
    bullet_list(page, ["3 bis 5 Minuten", "direkt mit starken Szenen starten", "kein langes Intro", "Spieler klar markieren", "positionsrelevante Aktionen zeigen", "Full Match Link bereithalten", "keine ablenkende Musik"], 60, 270, 195, size=9.5, gap=37)
    draw_round_rect(page, 335, 242, 170, 118, COLORS["green"], None, radius=14)
    add_text(page, "00:30", 365, 270, 110, 36, size=30, color=COLORS["gold"], font="hebo", align=1)
    add_text(page, "Die ersten Sekunden entscheiden, ob ein Coach weiterschaut.", 355, 315, 130, 32, size=9.5, color=COLORS["white"], align=1)
    card(page, 315, 405, 244, 215, "Positionslogik", "Zeige nicht einfach deine schoensten Szenen. Zeige die Aktionen, die ein Coach fuer deine Position braucht: Verteidigen, Aufbauen, Vororientierung, Tempo, Abschluss, Pressing oder Torwartspiel.", fill=COLORS["green_light"])
    footer(page, 7, "Video")


def page_targeting(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 03", "Target Schools", "Gute Recherche spart Monate", section="Targeting")
    metrics = ["Division + Niveau", "Roster Need", "Academic Fit", "Costs + Aid", "Location", "Kaderstruktur", "Internationals", "Coach Signals"]
    for i, item in enumerate(metrics):
        x = 48 + (i % 2) * 250
        y = 220 + (i // 2) * 72
        draw_round_rect(page, x, y, 210, 46, COLORS["white"], COLORS["line"], radius=10)
        page.draw_circle((x + 22, y + 23), 10, color=None, fill=COLORS["gold"])
        add_text(page, str(i + 1).zfill(2), x + 15, y + 17, 14, 10, size=8, color=COLORS["white"], font="hebo", align=1)
        add_text(page, item, x + 42, y + 17, 145, 12, size=10, color=COLORS["green"], font="hebo")
    draw_round_rect(page, 62, 578, 470, 92, COLORS["green"], None, radius=14)
    add_text(page, "Regel", 90, 598, 80, 15, size=10, color=COLORS["gold"], font="hebo")
    add_text(page, "Die beste Schule ist nicht die bekannteste. Die beste Schule ist die, bei der Niveau, Studium, Kosten, Timing und Coach Need zusammenpassen.", 90, 620, 410, 36, size=12.5, color=COLORS["white"], align=1)
    footer(page, 8, "Targeting")


def page_outreach(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 04", "Coach Outreach", "Kurz, konkret und leicht zu pruefen", section="Outreach")
    draw_round_rect(page, 36, 218, 523, 78, COLORS["green"], None, radius=10)
    add_text(page, "Subject Line", 58, 235, 130, 16, size=11, color=COLORS["gold"], font="hebo")
    add_text(page, "Class of [Year] - [Position] - [Name] - [Strong Signal]", 58, 262, 480, 18, size=11.5, color=COLORS["white"], font="cour", align=1)
    steps = [("01", "Wer du bist"), ("02", "Wo du spielst"), ("03", "Warum dieses Programm passt"), ("04", "Direkte Links zu Video und Profil"), ("05", "Klare, einfache Frage")]
    for i, (n, s) in enumerate(steps):
        y = 340 + i * 54
        page.draw_circle((70, y + 15), 15, color=None, fill=COLORS["green"])
        add_text(page, n, 61, y + 9, 18, 8, size=8, color=COLORS["white"], font="hebo", align=1)
        add_text(page, s, 105, y + 7, 390, 18, size=13, color=COLORS["ink"], font="hebo")
        page.draw_line((105, y + 34), (515, y + 34), color=COLORS["line"], width=0.6)
    draw_round_rect(page, 58, 652, 480, 48, COLORS["green_light"], None, radius=10)
    add_text(page, "Keine grossen Anhaenge im Erstkontakt. Nutze direkte Links.", 86, 669, 420, 14, size=11.5, color=COLORS["green"], font="hebo", align=1)
    footer(page, 9, "Outreach")


def page_followup(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 05", "Follow-up System", "Dranbleiben, ohne unprofessionell zu wirken", section="Follow-up")
    card(page, 45, 230, 220, 170, "Follow-up 1", "7 bis 10 Tage nach der ersten E-Mail. Antworte im selben Thread und verlinke dein Video erneut.", fill=COLORS["white"])
    card(page, 330, 230, 220, 170, "Follow-up 2", "14 Tage spaeter. Am besten mit echtem Update: neues Video, neue Noten, neues Spiel oder neuer Full Match Link.", fill=COLORS["white"])
    page.draw_line((265, 315), (330, 315), color=COLORS["gold"], width=2)
    updates = ["neues Highlight Video", "neuer Full Match Link", "TOEFL / SAT / Noten-Update", "neue Liga- oder Spielinformationen", "Turnier, Showcase oder Coach-Feedback"]
    card(page, 75, 465, 445, 160, "Gute Gruende fuer ein Update", None, fill=COLORS["green_light"])
    bullet_list(page, updates, 102, 520, 380, size=9.5, gap=21)
    draw_round_rect(page, 92, 660, 410, 42, COLORS["green"], None, radius=10)
    add_text(page, "Follow-ups sind kein Betteln. Sie sind professionelle Organisation.", 112, 674, 370, 14, size=11, color=COLORS["white"], font="hebo", align=1)
    footer(page, 10, "Follow-up")


def page_tracker(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 06", "Outreach Tracker", "Daten statt Gefuehle", section="Tracker")
    cols = [
        ["School", "Division", "State", "Conference"],
        ["Coach", "Email", "Date Contacted", "Follow-ups"],
        ["Status", "Response Notes", "Fit Score", "Next Step"],
    ]
    x0, y0 = 42, 230
    for c, col in enumerate(cols):
        card(page, x0 + c * 174, y0, 156, 230, f"Block {c+1}", None, fill=COLORS["white"])
        bullet_list(page, col, x0 + c * 174 + 20, y0 + 62, 118, size=9.2, gap=34)
    statuses = "Not Contacted  ->  Contacted  ->  Follow-up Needed  ->  Replied  ->  Interested  ->  Call Scheduled  ->  Offer Received  ->  Closed"
    card(page, 52, 525, 492, 112, "Status Flow", statuses, fill=COLORS["green"])
    add_text(page, "Wenn du 40 bis 100 Programme kontaktierst, brauchst du ein System. Sonst vergisst du Follow-ups, ueberschaetzt Interesse und verlierst den Ueberblick.", 76, 668, 445, 42, size=11, color=COLORS["ink"], align=1)
    footer(page, 11, "Tracker")


def page_academics(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 07", "Academics + Scholarship Reality", "Nicht die grosse Zahl zaehlt, sondern der Eigenanteil", section="Fit")
    factors = ["sportliches Niveau", "akademische Leistung", "Timing", "Position Need", "Division", "Budget des Programms", "internationale Kosten", "Coach Prioritaeten"]
    card(page, 38, 220, 245, 330, "Was Aid beeinflussen kann", None)
    bullet_list(page, factors, 60, 275, 190, size=9.2, gap=30)
    card(page, 318, 220, 240, 330, "Die Rechnung", None, fill=COLORS["green_light"])
    add_text(page, "Total Cost\n- Athletic Aid\n- Academic Aid\n- Other Aid\n= Out-of-Pocket Cost", 346, 292, 180, 145, size=18, color=COLORS["green"], font="hebo", align=1, lineheight=1.2)
    add_text(page, "Ein hohes Scholarship klingt gut. Entscheidend ist, was deine Familie pro Jahr wirklich zahlen muss.", 340, 465, 195, 42, size=10, color=COLORS["ink"], align=1)
    draw_round_rect(page, 72, 610, 452, 62, COLORS["green"], None, radius=12)
    add_text(page, "BetOnU unterstuetzt Scholarship Pursuit durch Vorbereitung und Struktur. Es vergibt keine Scholarships und garantiert keine Offers.", 94, 626, 408, 26, size=10.5, color=COLORS["white"], align=1)
    footer(page, 12, "Fit")


def page_template(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Worksheet", "Email Template", "Eine solide erste Coach-Mail", section="Template")
    draw_round_rect(page, 42, 210, 512, 505, COLORS["white"], COLORS["line"], radius=12)
    template = (
        "Subject: Class of [Grad Year] - [Position] - [Full Name] - Highlight Video\n\n"
        "Dear Coach [Last Name],\n\n"
        "My name is [Name], and I am a [Position] from [Country], currently playing for [Club] in [League].\n\n"
        "I am scheduled to graduate in [Month Year] and I am looking for a realistic college soccer opportunity starting in [Fall/Spring Year].\n\n"
        "After researching [University Name], I am interested in your program because [specific reason].\n\n"
        "Direct links:\n- Highlight Video: [Link]\n- Recruiting Profile: [Link]\n- Full Match: [Link]\n\n"
        "Would you be open to reviewing my profile and letting me know if my position could fit your recruiting needs?\n\n"
        "Best regards,\n[Name]"
    )
    add_text(page, template, 68, 238, 460, 442, size=10.5, color=COLORS["ink"], font="cour", lineheight=1.17)
    footer(page, 13, "Template")


def page_calls(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 08", "Coach Call Prep", "Gute Fragen zeigen Reife", section="Calls")
    questions = ["What are you looking for in my position?", "How many players do you currently have in my position?", "What does a typical week look like for your team?", "How do athletic and academic scholarships work?", "What are the next steps if you are interested?", "What academic requirements should I prepare for?"]
    card(page, 40, 220, 520, 275, "Fragen, die du stellen kannst", None, fill=COLORS["white"])
    bullet_list(page, questions, 66, 275, 455, size=9.4, gap=34)
    card(page, 40, 535, 520, 130, "Nach dem Call", None, fill=COLORS["green_light"])
    bullet_list(page, ["Notizen direkt in den Tracker", "naechsten Schritt festhalten", "Follow-up bedanken", "Kosten und Fit sachlich pruefen"], 68, 588, 430, size=9.8, gap=22)
    footer(page, 14, "Calls")


def page_fit(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 09", "Fit Evaluation", "Ein Angebot ist mehr als eine Zahl", section="Evaluation")
    fits = [
        ("Athletic Fit", "Niveau, Spielzeit, Position Need, Trainerstil."),
        ("Academic Fit", "Studienfach, Zulassung, akademische Unterstuetzung."),
        ("Financial Fit", "Gesamtkosten, Aid, Eigenanteil, Zusatzkosten."),
        ("Personal Fit", "Ort, Campus, Kultur, Entfernung, Lebensgefuehl."),
        ("Process Fit", "Kommunikation, Klarheit, Vertrauen, naechste Schritte."),
    ]
    for i, (h, b) in enumerate(fits):
        y = 220 + i * 78
        page.draw_circle((66, y + 27), 20, color=None, fill=COLORS["green"])
        add_text(page, str(i + 1), 58, y + 18, 16, 10, size=12, color=COLORS["white"], font="hebo", align=1)
        card(page, 105, y, 430, 58, h, b, fill=COLORS["white"])
    draw_round_rect(page, 72, 650, 452, 44, COLORS["green"], None, radius=10)
    add_text(page, "Eine College-Entscheidung ist ein Vier-Jahres-Paket. Bewerte sie nicht nur nach dem groessten Scholarship.", 96, 664, 405, 14, size=10.2, color=COLORS["white"], align=1)
    footer(page, 15, "Evaluation")


def page_action_plan(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Kapitel 10", "90-Tage-Action-Plan", "Dein erster sauberer Recruiting-Sprint", section="Plan")
    blocks = [
        ("Tage 1-30", "Foundation", ["Profil-Daten sammeln", "Video-Material sichten", "30 Target Schools", "E-Mail + Tracker"]),
        ("Tage 31-60", "Materials + Targeting", ["Video finalisieren", "Profile bauen", "50 Schulen", "Templates personalisieren"]),
        ("Tage 61-90", "Outreach + Feedback", ["40+ Coaches kontaktieren", "Follow-ups senden", "Antworten tracken", "Calls vorbereiten"]),
    ]
    for i, (days, head, items) in enumerate(blocks):
        x = 38 + i * 176
        card(page, x, 235, 160, 360, days, None, fill=COLORS["white"])
        add_text(page, head, x + 16, 287, 128, 36, size=14, color=COLORS["green"], font="hebo", align=1)
        bullet_list(page, items, x + 18, 360, 124, size=8.6, gap=42)
    draw_round_rect(page, 70, 645, 455, 45, COLORS["green"], None, radius=10)
    add_text(page, "Das Ziel der ersten 90 Tage ist nicht Perfektion. Das Ziel ist ein funktionierendes System.", 94, 660, 407, 14, size=10.5, color=COLORS["white"], font="hebo", align=1)
    footer(page, 16, "Plan")


def page_weekly(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Execution", "Weekly Recruiting System", "Mach Recruiting zu einer Routine", section="Routine")
    days = [
        ("Montag", "5-10 Programme recherchieren"),
        ("Dienstag", "E-Mails personalisieren"),
        ("Mittwoch", "Outreach senden"),
        ("Donnerstag", "Profil, Video und Social Presence pruefen"),
        ("Freitag", "Follow-ups senden und Tracker aktualisieren"),
        ("Wochenende", "Video, Academics, Training und neue Clips"),
    ]
    y = 205
    for d, task in days:
        draw_round_rect(page, 52, y, 490, 52, COLORS["white"], COLORS["line"], radius=10)
        add_text(page, d, 76, y + 17, 100, 12, size=11, color=COLORS["green"], font="hebo")
        add_text(page, task, 190, y + 17, 320, 12, size=10.5, color=COLORS["ink"])
        y += 67
    draw_round_rect(page, 76, 650, 442, 45, COLORS["green_light"], None, radius=10)
    add_text(page, "Recruiting ist keine einmalige Aktion. Es ist eine Routine.", 102, 665, 390, 14, size=11, color=COLORS["green"], font="hebo", align=1)
    footer(page, 17, "Routine")


def page_mistakes(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "Checkliste", "Common Mistakes", "Diese Fehler kosten Spielern Momentum", section="Mistakes")
    mistakes = ["zu spaet starten", "nur D1 targeten", "generische E-Mails senden", "kein Follow-up machen", "schwaches Video verschicken", "keine Full Match Option haben", "Academics ignorieren", "Coach-Antworten ueberschaetzen", "kein Tracking-System nutzen", "Angebote nur nach Scholarship-Hoehe bewerten", "passiv auf Entdeckung warten"]
    x, y = 60, 220
    for i, item in enumerate(mistakes):
        col = i % 2
        row = i // 2
        px = x + col * 250
        py = y + row * 62
        page.draw_rect(rect(px, py, 17, 17), color=COLORS["gold"], width=1)
        add_text(page, item, px + 28, py - 1, 195, 25, size=9.5, color=COLORS["ink"])
    draw_round_rect(page, 72, 650, 452, 48, COLORS["green"], None, radius=10)
    add_text(page, "Wenn du diese Fehler reduzierst, wirkst du sofort professioneller.", 98, 667, 400, 14, size=11, color=COLORS["white"], font="hebo", align=1)
    footer(page, 18, "Mistakes")


def page_system(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page)
    title(page, "BetOnU", "Was das System leisten soll", "Struktur ja. Falsche Versprechen nein.", section="System")
    card(page, 40, 220, 235, 360, "BetOnU hilft mit", None, fill=COLORS["green_light"])
    bullet_list(page, ["Recruiting-Struktur", "Profile- und Video-Checklisten", "Coach-Outreach-Vorlagen", "Follow-up-Systeme", "Tracker-Logik", "Feedback und Accountability"], 62, 280, 185, size=9.4, gap=37)
    card(page, 320, 220, 235, 360, "BetOnU macht nicht", None, fill=COLORS["white"])
    bullet_list(page, ["Scholarships garantieren", "Coach-Antworten versprechen", "Admissions oder Visa sichern", "fuer dich die Arbeit uebernehmen", "als Recruiting-Agentur auftreten"], 342, 280, 185, size=9.4, gap=44, check=False)
    draw_round_rect(page, 80, 630, 435, 54, COLORS["green"], None, radius=12)
    add_text(page, "Der Spieler bleibt verantwortlich. Das System gibt Richtung.", 102, 648, 390, 16, size=13, color=COLORS["white"], font="hebo", align=1)
    footer(page, 19, "System")


def back_cover(doc):
    page = doc.new_page(width=W, height=H)
    draw_page_bg(page, True)
    add_text(page, "Bet on yourself.", 70, 145, 455, 84, size=38, color=COLORS["white"], font="hebo", align=1)
    add_text(page, "Build the profile. Cut the video. Contact the coaches. Track the process. Improve every week.", 88, 260, 420, 70, size=18, color=COLORS["cream"], align=1, lineheight=1.15)
    draw_round_rect(page, 138, 390, 320, 72, (0.12, 0.27, 0.21), None, radius=16)
    add_text(page, "TAKE CONTROL OF YOUR RECRUITING", 165, 418, 266, 16, size=13, color=COLORS["gold"], font="hebo", align=1)
    add_text(page, "BetOnU", 185, 668, 225, 62, size=34, color=COLORS["white"], font="hebo", align=1)
    page.draw_circle((382, 703), 4, color=None, fill=COLORS["gold"])
    add_text(page, "Guidance. Structure. Feedback. Accountability.", 120, 738, 355, 16, size=11, color=(0.8, 0.84, 0.78), align=1)


def build():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    RENDER_DIR.mkdir(parents=True, exist_ok=True)
    doc = fitz.open()
    cover(doc)
    page_intro(doc)
    page_reality(doc)
    page_shift(doc)
    page_roadmap(doc)
    page_profile(doc)
    page_video(doc)
    page_targeting(doc)
    page_outreach(doc)
    page_followup(doc)
    page_tracker(doc)
    page_academics(doc)
    page_template(doc)
    page_calls(doc)
    page_fit(doc)
    page_action_plan(doc)
    page_weekly(doc)
    page_mistakes(doc)
    page_system(doc)
    back_cover(doc)
    doc.set_metadata({
        "title": "BetOnU Recruiting Starter Playbook",
        "author": "BetOnU",
        "subject": "DIY college soccer recruiting guide",
    })
    doc.save(PDF_PATH, deflate=True, garbage=4)
    doc.close()

    check = fitz.open(PDF_PATH)
    for i, page in enumerate(check, 1):
        pix = page.get_pixmap(matrix=fitz.Matrix(0.75, 0.75), alpha=False)
        pix.save(RENDER_DIR / f"page_{i:02d}.png")
    check.close()
    print(PDF_PATH)
    print(RENDER_DIR)


if __name__ == "__main__":
    build()
